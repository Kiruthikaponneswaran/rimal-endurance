CREATE DATABASE IF NOT EXISTS rimal;
USE rimal;
CREATE TABLE IF NOT EXISTS items(id INT AUTO_INCREMENT PRIMARY KEY,type VARCHAR(20) NOT NULL,title VARCHAR(150) NOT NULL,date DATE NOT NULL,detail TEXT,image VARCHAR(255),title_ar VARCHAR(150) DEFAULT '',detail_ar TEXT);
INSERT INTO items(type,title,date,detail,image,title_ar,detail_ar) VALUES
('races','Golden Dunes 120 km','2027-01-16','Four loops with veterinary gates.','assets/images/race1.jpg','الكثبان الذهبية 120 كم','أربع جولات مع بوابات بيطرية.'),
('news','Season calendar announced','2026-12-01','Sample story.','assets/images/news1.jpg','الإعلان عن جدول الموسم','قصة تجريبية.'),
('riders','Sample Rider One','2026-12-01','Endurance rider profile.','assets/images/rider1.jpg','الفارس التجريبي الأول','ملف تعريفي لفارس قدرة.');
