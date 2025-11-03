import { motion } from "framer-motion";
<motion.button
variants={bounceInvariants}
initial='hidden'
animate={isvisible ? 'visible' : 'hidden'}
whileHover={{scale:1.25}}
className='bg-black border-2 border-amber-500 text-white hover:text-amber-500 font-bold px-6 py-3 rounded-3xl transition'
>
    Web Projects

</motion.button>
import { motion } from "framer-motion";
<motion.button
variants={bounceInvariants}
initial='hidden'
animate={isvisible ? 'visible' : 'hidden'}
whileHover={{scale:1.25}}
className='bg-black border-2 border-amber-500 text-white hover:text-amber-500 font-bold px-6 py-3 rounded-3xl transition'
>
    Mobile Projects

</motion.button>