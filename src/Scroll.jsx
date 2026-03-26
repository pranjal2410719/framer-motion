import React from "react";
import { motion, useScroll } from "framer-motion";
import "./App.css";

const Scroll = () => {
  const { scrollYProgress } = useScroll();
  console.log(scrollYProgress);

  return (
    <div className="p-20 text-center text-amber-200 text-2xl font-mono">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="bg-red-500 w-full h-5 fixed top-0 left-0 origin-left"
      ></motion.div>
      <h1 className="text-5xl font-bold mb-10">Hell</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
        quod quo vel accusamus, ut maxime. Dicta quis, minus sequi
        exercitationem suscipit eveniet aspernatur pariatur officiis, at
        temporibus delectus id magni inventmonoore odio quos libero architecto,
        recusandae totam rem voluptatibus distinctio nam. Porro ex dicta amet,
        minus nulla accusantium? Adipisci accusamus possimus optio molestiae
        veritatis! Cum eaque dicta officia dignissimos fuga unde harum laborum
        reprehenderit ipsa officiis sint quaerat est ex molestiae alias
        voluptatum recusandae, maxime provident nisi quisquam suscipit!
        Assumenda, voluptas sint officia labore officiis quae odio molestiae
        fuga a ducimus nemo aperiam rem velit recusandae? Aperiam neque minus
        commodi tenetur quod repellendus laudantium placeat, veritatis nihil
        harum aspernatur magni quam iusto doloremque, quisquam eligendi sapiente
        totam, corporis ipsum! Nihil dignissimos qui dolorum nobis ipsa
        repellendus, quidem obcaecati eaque incidunt cupiditate et sit, placeat
        mollitia. Et quibusdam perspiciatis nihil aut in. Earum recusandae
        doloribus id expedita tempora sunt minus facilis iste at atque accusamus
        maxime nam eveniet totam repudiandae, quod amet molestias nihil repellat
        hic maiores deleniti? Optio enim eveniet dolorem aliquid, ipsa veritatis
        sunt temporibus quo ad fugiat dolore id alias assumenda tempore
        accusantium dolores beatae totam asperiores consequuntur voluptatum,
        perspiciatis quae repudiandae ipsum. Nobis natus laborum consequatur
        magni.
      </p>
      <br />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo at
        suscipit, explicabo doloribus ducimus quibusdam, sunt necessitatibus
        consectetur quos, aspernatur voluptate! Quasi laudantium, vel ratione
        quo natus atque optio praesentium nisi et minima tempora quas numquam
        illum nulla inventore omnis! Fugiat illo provident unde, rem deleniti
        laboriosam, harum ullam neque, architecto atque itaque quo repellat iste
        autem tempore. Voluptatem magnam ipsum numquam cum animi est provident
        nobis quos itaque dolores! Id ex obcaecati, quas eligendi sapiente quos
        veniam laudantium necessitatibus eos quam sit ad nisi, nostrum sequi
        officiis consequatur quod. Sit voluptates quaerat, debitis harum
        possimus culpa similique alias molestiae earum magnam obcaecati itaque
        consectetur, accusantium maxime eius neque! Dolorem magni dolor,
        doloremque deleniti iusto pariatur nam recusandae ipsam laborum natus,
        ducimus numquam et molestias molestiae delectus eveniet! Aspernatur
        velit porro eos dolorem ad? Temporibus minus optio officia iste, error
        explicabo. Tenetur earum, dolorum repellat nemo esse saepe magnam fuga
        nulla odit labore eos, asperiores possimus ipsa. Beatae veniam, nam
        totam laudantium soluta nihil necessitatibus amet ea eligendi adipisci
        inventore praesentium voluptate sequi quasi id nemo natus vel, iure non,
        tenetur assumenda doloremque reprehenderit. Ratione hic quaerat dolores
        tempore officiis laboriosam, quo quae, aut cumque quidem dicta natus
        libero necessitatibus.
      </p>
      <br />
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam ratione
        saepe quasi odit veritatis libero tenetur. Sunt illo fuga architecto
        magni nesciunt, eveniet illum rerum adipisci nihil iste cupiditate,
        accusantium magnam! Porro aperiam earum saepe distinctio quod esse vero
        ipsa iste aliquam et. Aliquid natus dignissimos ea delectus et dicta
        repudiandae dolorum? Aliquid aspernatur ullam magni minus impedit est
        repudiandae. Beatae accusamus aliquam et enim ex, aspernatur fugit
        placeat similique perspiciatis voluptates, quam accusantium vitae unde!
        Aspernatur voluptatibus magnam suscipit aut voluptates doloribus.
        Deleniti soluta ad inventore nihil explicabo ab nesciunt quidem quisquam
        laborum, earum odit, sed ipsam tenetur ducimus fugiat incidunt
        perferendis dolorem doloribus, aut debitis pariatur! Quaerat quia unde
        quas, id modi debitis animi omnis consequatur laborum provident ab saepe
        aperiam dolores reiciendis eveniet, neque, eaque ea cumque a quo iure
        exercitationem! Amet nesciunt, fugit voluptatum quis, esse praesentium
        quas eaque expedita, rerum alias tempora repellat dolores modi impedit
        qui laudantium recusandae odit ut nobis laboriosam nam voluptas iusto!
        Quod ipsa assumenda minus suscipit veritatis sint. Voluptas a nostrum
        provident obcaecati quae cupiditate dolorum similique corrupti fuga ad
        consequatur molestias facilis eum neque, dicta minima sed quo alias
        mollitia hic? Asperiores repellat numquam corrupti officia repudiandae
        cum odio minima. Et odio similique veniam itaque quisquam corrupti non
        quo? Quas dolor voluptatem porro, quaerat animi obcaecati totam ad
        labore iure veniam ab aperiam, laudantium distinctio quasi molestiae
        quos eius excepturi praesentium. Soluta voluptates delectus repudiandae
        nobis accusamus ad omnis eaque placeat nulla eveniet reiciendis ab iste
        explicabo blanditiis quis quam quibusdam, aut, id consequuntur ex
        itaque, perferendis excepturi. Natus amet unde temporibus et, cum magnam
        deserunt est modi, neque dolore nostrum! Ducimus commodi voluptates
        neque inventore dolores. Aliquam dignissimos sed ipsam provident saepe
        ducimus magnam? Nihil, doloribus provident ipsum harum illum, amet
        suscipit non, impedit consequatur enim eveniet magni.
      </p>
    </div>
  );
};

export default Scroll;
