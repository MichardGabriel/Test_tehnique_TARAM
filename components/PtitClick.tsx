import Image from "next/image";
import Pit from "../public/3_Un_Ptit_Click.png";

const Pitclick = () => {
  return (
    <div
      className="
        absolute
        -left-10
        -bottom-8
        hidden
        md:block
        z-20
        pointer-events-none
       
      "
    >
      <Image
        src={Pit}
        width={250}
        height={180}
        alt="Ptit click"
        className="w-24  "
        priority
      />
    </div>
  );
};

export default Pitclick;
