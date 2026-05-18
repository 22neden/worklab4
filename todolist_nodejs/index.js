var express = require("express");
var bodyParser = require("body-parser");
var app = express();

// Налаштування обробки даних форм та статичних файлів CSS
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

// Ініціалізація початкових масивів даними
var task = ["Опанувати JavaScript", "Опанувати Node.js"];
var complete = ["Опанувати HTML та CSS", "Опанувати Git та GitHub"];

// Маршрут для відображення головної сторінки (GET)
app.get("/", function (req, res) {
    res.render("index", { task: task, complete: complete });
});

// Маршрут публікації для додавання нового завдання в масив (POST)
app.post("/addnewtask", function (req, res) {
    var newTask = req.body.newtask;
    if (newTask && newTask.trim() !== "") {
        task.push(newTask.trim());
    }
    res.redirect("/");
});

// Маршрут для переміщення виконаних завдань (POST)
app.post("/movetocompletetask", function (req, res) {
    var completeTask = req.body.check;

    if (typeof completeTask === "string") {
        complete.push(completeTask);
        task.splice(task.indexOf(completeTask), 1);
    } else if (typeof completeTask === "object" && completeTask !== undefined) {
        for (var i = 0; i < completeTask.length; i++) {
            complete.push(completeTask[i]);
            task.splice(task.indexOf(completeTask[i]), 1);
        }
    }
    res.redirect("/");
});

app.listen(3000, function () {
    console.log("Вебзастосунок 'Список завдань' запущено на http://localhost:3000");
});