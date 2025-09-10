function score(marks) {
    if(marks >79 ){
        return  "A"
    }else if (marks >= 60){
        return "B"
    }else if (marks >= 49){
        return  "C"
    }else if(marks >= 40){
        return  "D"
    }else {
        return "E"
    }
}


document.getElementById("grade_form").addEventListener("submit",function(event) {
    event.preventDefault();
        const marks =parseInt(document.getElementById("my_grade").value);
    const grade =score(marks);

    document.getElementById("results").innerText = `GRADE: ${grade}`;
});




function checkSpeed(speed) {
    if(speed < 70) {
        return "Ok";
    }else if (speed >= 75) {
        return "Point: 1";
    }else if (speed >= 80) {
        return "Point: 2";
    }else if (speed >= 85) {
        return "Point: 3";
    }else if (speed >= 90) {
        return "Point: 4";
    }else if (speed >= 95) {
        return "Point: 5";
    }else if (speed >= 100) {
        return "Point: 6";
    }else if (speed >= 105) {
        return "Point: 7";
    }else if (speed >= 110) {
        return "Point: 8";
    }else if (speed >= 115) {
        return "Point: 9";
    }else if (speed >= 120) {
        return "Point: 10";
    }else if (speed >= 125) {
        return "Point: 11";
    }else if (speed >= 130) {
        return "Point: 12";
    }else if ( speed> 130) {
        return "License suspended";
    }
}
document.getElementById("speedform").addEventListener("submit",function(event){
    event.preventDefault();
        const speed =parseInt(document.getElementById("speed_detector").value);
    const velocity =checkSpeed(speed);

    document.getElementById("totalspeed").innerText = `SPEED: ${velocity}`;
       
});



