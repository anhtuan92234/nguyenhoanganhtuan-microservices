USE room_db;

-- Kiểm tra buildings
SELECT * FROM buildings;

-- Kiểm tra room_types
SELECT * FROM room_types;

-- Kiểm tra rooms
SELECT * FROM rooms;

-- Thống kê số lượng phòng theo khu trọ
SELECT
    b.name AS building_name,
    COUNT(r.id) AS total_rooms
FROM buildings b
LEFT JOIN rooms r ON b.id = r.building_id
GROUP BY b.id, b.name;

-- Thống kê trạng thái phòng
SELECT
    status,
    COUNT(*) AS total
FROM rooms
GROUP BY status;

-- Kiểm tra ảnh phòng
SELECT * FROM room_images;
