import React, {useState, useEffect, useRef} from "react";

function CountdownTimer(){

    const [isRunning, setIsRunning] = useState(false);
    const [timer, setTimer] = useState({
        minutes:0,
        seconds:0
    })
    const [minutes, setMinutes] = useState('');
    const [seconds, setSeconds] = useState('');
    const intervalIdRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {

        if(isRunning)
        {
            intervalIdRef.current = setInterval(() => {
                setTimer(t => {
                    if(t.seconds > 0)
                        return {...t, seconds: t.seconds - 1};
                    else if(t.seconds == 0 && t.minutes > 0)
                        return {...t, minutes: t.minutes - 1, seconds: 59};
                    else
                    {
                        setIsRunning(false);
                        return {...t, minutes: 0, seconds: 0};
                    }
                        
                });
            }, 1000);

        }

        return () => clearInterval(intervalIdRef.current);

    }, [isRunning])

    function handleMinuteChange(event){

        if(event.target.value == '')
        {
            setMinutes('');
            return;
        }

        if(!isNaN(event.target.value) && event.target.value > 0 && event.target.value <= 60)
            setMinutes(parseInt(event.target.value));
    }

    function handleSecondsChange(event){

        if(event.target.value == '')
        {
            setSeconds('');
            return;
        }

        if(!isNaN(event.target.value) && event.target.value > 0 && event.target.value < 60)
            setSeconds(parseInt(event.target.value));
    }

    function start(){

        let newTimer;
        if(isPaused)
        {
            newTimer = {...timer}

        }
        else
        {
            newTimer = {...timer};
            newTimer.minutes = minutes;
            newTimer.seconds = seconds;
        }

        setTimer(newTimer);
        setMinutes('');
        setSeconds('');
        setIsRunning(true);
        setIsPaused(false);
    }

    function pause(){
        setIsPaused(true);
        setIsRunning(false);
    }

    function reset(){
        setIsRunning(false);
        setIsPaused(false);
        setTimer(t => ({...t, minutes: 0, seconds: 0}));
        setMinutes('');
        setSeconds('');
    }

    function formatTime(){

        let min;
        let sec;

        if(!isRunning){
            if(timer.seconds > 0 || timer.minutes > 0){
                min = String(timer.minutes).padStart(2,"0");
                sec = String(timer.seconds).padStart(2,"0");
            }
            else{
                min = String(minutes).padStart(2,"0");
                sec = String(seconds).padStart(2,"0");
            }

        }
        else{
            min = String(timer.minutes).padStart(2,"0");
            sec = String(timer.seconds).padStart(2,"0");
        }


        return `${min}:${sec}`;
    }

    return(<>
        <div>
            <h1><b>Countdown Timer</b></h1>
            <h1>{formatTime()}</h1>
            <input
            type="number"
            min="0"
            step="1"
            placeholder="Enter Minutes"
            value={minutes}
            onChange={handleMinuteChange}
            />
            <input
            type="number"
            min="0"
            step="1"
            placeholder="Enter Seconds"
            value={seconds}
            onChange={handleSecondsChange}
            />
            <br></br>
            <br></br>
            <button
            onClick={start}
            >
                {isPaused ? "Resume" : "Start"}
            </button>
            <button
            onClick={pause}
            >
                Pause
            </button>
            <button
            onClick={reset}
            >
                Reset
            </button>
        </div>
    </>);
}

export default CountdownTimer