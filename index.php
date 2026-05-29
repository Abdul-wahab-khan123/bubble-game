<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bubble Game</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <div class="bubble_wrap">
        <div class="main">
            <div class="bubble_top">
                <div class="elem">
                    <h6>Hit</h6>
                    <div class="box" id="hitVal">
                        0
                    </div>
                </div>
                <div class="elem">
                    <h6>Timer</h6>
                    <div id="timerVal" class="box">
                        60
                    </div>
                </div>
                <div class="elem">
                    <h6>Score</h6>
                    <div id="scoreVal" class="box">
                        0
                    </div>
                </div>
            </div>
            <div class="bubble_bottom"></div>
        </div>
    </div>

    <script src="script.js"></script>
</body>

</html>
