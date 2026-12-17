CREATE DATABASE IF NOT EXISTS rimal;
USE rimal;
CREATE TABLE IF NOT EXISTS items(id INT AUTO_INCREMENT PRIMARY KEY,type VARCHAR(20) NOT NULL,title VARCHAR(150) NOT NULL,date DATE NOT NULL,detail TEXT,image VARCHAR(255),title_ar VARCHAR(150) DEFAULT '',detail_ar TEXT);
INSERT INTO items(type,title,date,detail,image,title_ar,detail_ar) VALUES
('races','Golden Dunes 120 km','2027-01-16','Four loops with veterinary gates.','assets/images/race1.jpg','الكثبان الذهبية 120 كم','أربع جولات مع بوابات بيطرية.'),
('news','Season calendar announced','2026-12-01','Sample story.','assets/images/news1.jpg','الإعلان عن جدول الموسم','قصة تجريبية.'),
('riders','Sample Rider One','2026-12-01','Endurance rider profile.','assets/images/rider1.jpg','الفارس التجريبي الأول','ملف تعريفي لفارس قدرة.');

-- Added: newsletter, registrations, offers, coupons and articles
CREATE TABLE IF NOT EXISTS subscribers(id INT AUTO_INCREMENT PRIMARY KEY,email VARCHAR(190) NOT NULL UNIQUE,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS registrations(id INT AUTO_INCREMENT PRIMARY KEY,ref VARCHAR(20) NOT NULL UNIQUE,race_id INT NOT NULL,name VARCHAR(120) NOT NULL,horse VARCHAR(120),email VARCHAR(190) NOT NULL,phone VARCHAR(40),coupon VARCHAR(40) DEFAULT '',amount DECIMAL(8,2) NOT NULL,status VARCHAR(12) NOT NULL,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
INSERT INTO items(type,title,date,detail,image,title_ar,detail_ar) VALUES
('offers','Early-bird registration: 20% off Golden Dunes 120 km','2027-01-10','Use code DESERT20','','تسجيل مبكر: خصم 20% على سباق الكثبان الذهبية 120 كم','استخدم الرمز DESERT20'),
('offers','Team and family entries: 10% off every ride','2027-06-30','Use code RIMAL10','','اشتراكات الفرق والعائلات: خصم 10% على كل سباق','استخدم الرمز RIMAL10'),
('coupons','DESERT20','2027-01-10','20','','',''),
('coupons','RIMAL10','2027-06-30','10','','',''),
('articles','How a veterinary gate works','2026-12-05','At the end of every loop, each horse comes to a veterinary gate before it may continue.\n\nThe vet team checks the horse''s heart rate, hydration, gait and general condition. Only horses that pass are given their compulsory rest and sent on to the next loop.','assets/images/gallery3.jpg','كيف تعمل البوابة البيطرية','في نهاية كل جولة يمرّ كل فرس ببوابة بيطرية قبل أن يُسمح له بالمتابعة.');
