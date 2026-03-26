import React from "react";
import { motion } from "framer-motion";

const App = () => {
  return (
    <motion.div
      className="box"
      initial={{ x: 0, y: 0 }}
      // animate={{
      //   x: [0, 1000, 1000, 0, 0],
      //   y: [0, 0, 500, 500, 0],
      //   rotate: [0, 90, 180, 270, 360],
      // }}
      transition={{ duration: 5, repeat: Infinity }}
      whileHover={{ background: "green" }}
      drag
      dragConstraints={{ left: 0, top: 0, right: 1600, bottom: 500 }}
      dragDirectionLock="true"
      whileDrag={{ scale: 0.6, rotate: 360 }}
    ></motion.div>
  );
};

export default App;
