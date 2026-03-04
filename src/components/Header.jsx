import { motion } from "framer-motion";
import { FiGithub,  } from "react-icons/fi";


const Header = () => {
  return (
   <header className="absolute w-full z-50 transition-all duration-300">
       <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
          
          {/*Logo*/}
           
          <motion.div 
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
               type: "spring",
               stiffness: 120,
               delay: 0.2,
               duration: 0.5
          }}
          className="flex items-center">
              <div className="h-15 w-15 rounded-xl bg-gradient-to-r from-blue-950 to-sky-800 flex items-center justify-center text-sky-300 font-bold text-xl mr-3">
                 OrderingApp
              </div>
          </motion.div>
          {/*navigation*/}
           <nav className="lg:flex hidden space-x-8">
              {["Home", "Shop","About", "Contact"].map((item, index) => (
                <motion.a
                key={index}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                   type: "spring",
                   stiffness: 120,
                   delay: 0.7 + index * 0.2,
                   
                  }}
                className="relative text-gray-100 hover:text-gray-600 dark:hover:text-gray-500 font-medium transition-colors duration-300 group"
              href="#">
               
                {item}

              <span className="absolute bottom-0 left-0 w-0 h-0.5 text-sky-400 group-hover:w-full transition-all duration-300"></span>
              </motion.a>
              ))}
             </nav>
             {/*shop Icon*/}
             <div className="lg:flex hidden items-center space-x-4">
               <a className="" 
               href="#">
                <FiGithub className=""/>
               </a>
             </div>
       </div>

   </header>
  )
}

export default Header
