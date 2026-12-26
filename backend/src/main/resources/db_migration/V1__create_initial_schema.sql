CREATE TABLE students (
                          student_id BIGINT NOT NULL AUTO_INCREMENT,
                          student_email VARCHAR(100) NOT NULL,
                          student_gpa DECIMAL(4,2) DEFAULT NULL,
                          student_major VARCHAR(50) NOT NULL,
                          student_name VARCHAR(50) NOT NULL,
                          PRIMARY KEY (student_id),
                          UNIQUE KEY UK44jxugh0luvrfb82u1fnlg7v6 (student_email)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;


CREATE TABLE users (
                       user_id BIGINT NOT NULL AUTO_INCREMENT,
                       password VARCHAR(255) DEFAULT NULL,
                       username VARCHAR(100) NOT NULL,
                       role VARCHAR(255) NOT NULL,
                       provider VARCHAR(255) NOT NULL,
                       provider_id VARCHAR(255) DEFAULT NULL,
                       token_version INT NOT NULL,
                       PRIMARY KEY (user_id)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;