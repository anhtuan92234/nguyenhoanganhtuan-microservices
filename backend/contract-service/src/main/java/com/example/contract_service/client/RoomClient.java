package com.example.contract_service.client;

import java.math.BigDecimal;
import com.example.contract_service.exception.RemoteServiceException;
import com.example.contract_service.exception.ResourceNotFoundException;
import com.example.contract_service.exception.RoomServiceUnavailableException;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Component;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

@Component
public class RoomClient {
    private final RestClient roomRestClient;

    public RoomClient(RestClient roomRestClient) {
        this.roomRestClient = roomRestClient;
    }

    public RoomInfo getRoomById(Long roomId) {
        if (roomId == null || roomId <= 0) {
            throw new IllegalArgumentException("ID phòng không hợp lệ");
        }

        try {
            RoomInfo room = roomRestClient.get().uri("/api/rooms/{id}", roomId).retrieve().onStatus(
                status -> status.value() == 404,(request, response) -> {
                    throw new ResourceNotFoundException("Không tìm thấy phòng với ID: " + roomId);
                })
                .onStatus(HttpStatusCode::isError,(request, response) -> {
                    throw new RemoteServiceException("Room Service trả về lỗi khi lấy thông tin phòng");
                })
                .body(RoomInfo.class);

                // Kiểm tra dữ liệu nhận được
                if (room == null
                    || room.id() == null
                    || room.roomNumber() == null
                    || room.monthlyPrice() == null
                    || room.status() == null) {
                        throw new RemoteServiceException("Dữ liệu phòng nhận được không hợp lệ");
                }
                    
                if (room.monthlyPrice().compareTo(BigDecimal.ZERO) <= 0) {
                    throw new RemoteServiceException("Giá thuê phòng không hợp lệ");
                }
                
                return room;
            } catch (ResourceAccessException ex) {
                // Service không hoạt động hoặc timeout
                throw new RoomServiceUnavailableException("Room Service hiện không phản hồi. Vui lòng thử lại sau.");
            } catch (IllegalStateException ex) {
                // Load Balancer không tìm thấy instance nào của room-service
                throw new RoomServiceUnavailableException("Room Service hiện không có instance nào hoạt động. Vui lòng thử lại sau.");
            } catch (ResourceNotFoundException | RemoteServiceException | RoomServiceUnavailableException ex) {
                throw ex;
            } catch (RestClientException ex) {
                // Lỗi chuyển đổi JSON hoặc lỗi HTTP khác
                throw new RemoteServiceException("Không thể xử lý dữ liệu trả về từ Room Service");
            }
        }
        
        // DTO nhận dữ liệu từ Room Service
        public record RoomInfo(
            Long id,
            String roomNumber,
            BigDecimal monthlyPrice,
            BigDecimal depositAmount,
            String status,
            Long buildingId,
            String buildingName
        ) {}

        public void updateRoomStatus(Long roomId, String status) {
            try {
                roomRestClient.patch().uri(uriBuilder -> uriBuilder.path("/api/rooms/{id}/status")
                .queryParam("status", status)
                .build(roomId))
                .retrieve()
                .toBodilessEntity();
            } catch (ResourceAccessException ex) {
                throw new RoomServiceUnavailableException("Không thể cập nhật trạng thái phòng");
            } catch (IllegalStateException ex) {
                throw new RoomServiceUnavailableException("Không thể cập nhật trạng thái phòng: không có instance Room Service");
            } catch (RestClientException ex) {
                throw new RemoteServiceException("Room Service không thể cập nhật trạng thái phòng");
            }
        }
}