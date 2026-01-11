import React, {useState} from 'react'
import {AnimatePresence, motion} from "framer-motion";

const Card = ({project}) => {

    const [isHovered, setHovered] = useState(false);
    const containerVariants = {
        hidden: {
            opacity: 0,
        },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            },
        },
        exit: {
            opacity: 0,
            transition: {
                staggerChildren: 0.08,
                staggerDirection: -1,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 10,
        },
        show: {
            opacity: 1,
            y: 0,
        },
        exit: {
            opacity: 0,
            y: 10,
        },
    };


    return (
        <motion.div
            className={`aspect-video rounded-md bg-cover bg-center bg-no-repeat cursor-pointer`}
            style={{ backgroundImage: `url(${project.src})`}}
            onMouseEnter={() => {setHovered(true)}}
            onMouseLeave={() => {setHovered(false)}}>

            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        className="inset-0 p-1 flex flex-col gap-3 w-fit"
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                    >
                        <motion.div variants={itemVariants} className="backdrop-blur-md bg-white/20 border border-white/20 shadow-md p-1">
                            <h3 className={"text-white"}>{project.client}</h3>
                        </motion.div>
                        <motion.div variants={itemVariants} className="backdrop-blur-md bg-white/20 border border-white/20 shadow-md p-1">
                            <h3 className={"text-white"}>{project.description}</h3>
                        </motion.div>


                    </motion.div>
                )}
            </AnimatePresence>



        </motion.div>
    )
}
export default Card
