import { EyeClosed,Eye } from "lucide-react";
import { useState, type ChangeEvent } from "react";

interface password {
  className: string;
  data: {
    name: string;
    email: string;
    password: string;
  };
  onChangeHandler: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Password = ({ className, data, onChangeHandler }: password) => {
    const [show, setShow] = useState(false);
  return (
    <div className={`${className}`}>
      {/* Lock Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-zinc-500 dark:text-zinc-400"
        viewBox="0 0 24 24"
      >
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
      <input
        type={show ? "text" : "password"}
        placeholder="Password"
        className="bg-transparent text-zinc-600 dark:text-zinc-200 placeholder-zinc-500 dark:placeholder-zinc-400 outline-none text-sm w-full h-full"
        name="password"
        value={data.password}
        onChange={onChangeHandler}
      />
      <span onClick={()=> setShow(!show)} className="mr-3 ml-1 active:scale-95 transition-all duration-300">
        {show ? <Eye size={20} /> : <EyeClosed size={20} />}
      </span>
    </div>
  );
};

export default Password;
