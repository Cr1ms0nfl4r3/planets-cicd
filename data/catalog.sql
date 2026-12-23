PRAGMA foreign_keys = ON;

CREATE TABLE types (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE planets (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    type_id INTEGER NOT NULL REFERENCES types(id),
    diameter INTEGER NOT NULL CHECK(diameter > 0),
    moons TEXT NOT NULL DEFAULT ''
);

INSERT INTO types VALUES
(1,'Земная группа'), (2,'Газовый гигант'), (3,'Ледяной гигант');

INSERT INTO planets VALUES
(1,'Меркурийй',1,4879,''),
(2,'Венера',1,12104,''),
(3,'Земля',1,12742,'Луна'),
(4,'Марс',1,6779,'Фобос, Деймос'),
(5,'Юпитер',2,139820,'Ио, Европа, Ганимед, Каллисто'),
(6,'Сатурн',2,116460,'Титан'),
(7,'Уран',3,50724,'Титания'),
(8,'Нептун',3,49244,'Тритон');
