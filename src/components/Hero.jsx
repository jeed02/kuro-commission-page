import React, {useEffect, useState} from 'react'


const Hero = () => {
    const [windowsWidth, setWindowsWidth] = useState(0);

    useEffect(() => {

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWindowsWidth(window.innerWidth);

    }, [])

    const getBlocks = () => {

        const blockSize = windowsWidth * 0.05;

        const nbOfBlocks = Math.ceil(window.innerHeight / blockSize);

        return [...Array(nbOfBlocks).keys()].map((_, index) => {
            return <div onMouseEnter={(e) => {colorize(e.target)}} key={index}></div>
        })

    }

    const colorize = (el) => {
        el.style.backgroundColor = '#232222'
        setTimeout( () => {
            el.style.backgroundColor = 'transparent';
        }, 300)

    }

    return (
        <main className={"hero"}>
            <div className={"body"}>
                <h1 className={"text-[9rem] lg:text-[20rem] "}>UR</h1>
                <p>Vocalist | Animator</p>
            </div>

            <div className={"pixel-grid"}>
                {
                    windowsWidth > 0 && [...Array(20).keys()].map( (_, index) => {
                        return <div key={'b_' + index} className={"pixel-column"}>
                            {
                                getBlocks()
                            }
                        </div>
                    })
                }
            </div>

        </main>
    )
}
export default Hero
