import React, { useState,useRef,useEffect } from 'react'

function Timer() {
    

    const[time,setTime] = useState(0);
    const[isStarted,setStarted] = useState(false);
    const[isPaused,setPaused] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const intervalRef = useRef(null);

    useEffect(()=>{

        if(isStarted && !isPaused && time > 0){
            intervalRef.current = setInterval(()=>(
                setTime((prevTime)=>prevTime-1)
            ), 1000);
        }
        else if( time === 0 && isStarted){
            clearInterval(intervalRef.current);
            setStarted(false);
            alert('Time is up!');
        }
        return ()=> clearInterval(intervalRef.current);
    },[isStarted,isPaused,time])

    function handleInputChange(event){

        setTime(parseInt(event.target.value)*60);
        setInputValue(event.target.value);

    }

    function formatTime(){

        const minutes = String(Math.floor(time/60)).padStart(2,'0');
        const seconds = String(time%60).padStart(2,'0');

        return `${minutes}:${seconds}`;
    }

    function handleStart(){
        if(time > 0){
            setStarted(true);
            setPaused(false);
        }
    }

    function handleStop(){
        setPaused(true);
    }

    function handleReset(){
        clearInterval(intervalRef.current);
        setStarted(false);
        setPaused(false);
        setTime(0);
        setInputValue('');

    }


    return (
        <div className='bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900 h-[60%] w-[30%] min-w-[350px] rounded-2xl shadow-2xl flex flex-col justify-around items-center text-white p-8 border border-amber-600/30 backdrop-blur-sm'>

            <h1 className='text-4xl font-bold tracking-wide bg-gradient-to-r from-yellow-200 to-amber-100 bg-clip-text text-transparent drop-shadow-lg'>Countdown Timer</h1>
            <div className='w-full flex flex-col gap-6 items-center'>
                {/* add styling to input */}
                <input
                    disabled={isStarted}
                    value={inputValue}
                    onChange={handleInputChange}
                    type="number"
                    placeholder='Enter the time in minutes'
                    className='w-full border-2 border-amber-500/50 bg-white/10 backdrop-blur-md rounded-xl p-3 px-4 text-white placeholder-amber-200/60 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 shadow-lg hover:bg-white/15'
                />
                <div className='text-6xl font-extrabold tracking-wider bg-white/10 px-12 py-6 rounded-2xl shadow-inner border border-white/20 backdrop-blur-sm'>{formatTime()}</div>
            </div>
            <div className='flex gap-4 mt-2'>
                
                <button disabled={isStarted && !isPaused} onClick={handleStart} className='bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl px-6 py-3 cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'>{isPaused ? 'Resume' : 'Start'}</button>
                <button disabled={!isStarted || isPaused} onClick={handleStop} className='bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl px-6 py-3 cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'>Stop</button>
                <button onClick={handleReset} className='bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-xl px-6 py-3 cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'>Reset</button>
            </div>
        </div>
    )
}

export default Timer
