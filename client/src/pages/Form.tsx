import Logo from "@/assets/logo";
import Password from "@/components/Password";
import { useAppContext } from "@/context/AllContext";
import type { getUserD } from "@/types/appTypes";
import { AxiosError } from "axios";
import { useState, type ChangeEvent, type FormEvent } from "react";
import toast from "react-hot-toast";
import Loading from "./Loading";

const Form = () => {
  // state for login or register
  const [state, setState] = useState("login");
  const [loadingg, setLoadingg] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // state for input value
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const { chatAPI, fetchUser, checkAuth } = useAppContext();
  if (loadingg) {
    return (
      <div className="w-screen h-screen border flex justify-center items-center">
        <Loading />
      </div>
    );
  }
  // handle change input value
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // handle submit form
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (data.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }
    if (data.email.length === 0) {
      return setError("please Provide a valid Email");
    }
    if (state !== "login" && data.name.length === 0) {
      return setError("provide Your Name");
    }
    setLoadingg(true);

    const url = state === "login" ? "/user/login" : "/user/signup";
    try {
      const res = await chatAPI.post<getUserD>(url, {
        fullName: data.name,
        password: data.password,
        email: data.email,
      });

      const checkAuthentication = async () => {
        await checkAuth();
        await fetchUser();
        if (state === "login") {
          toast.success("User logged in");
        } else {
          toast.success("User registered");
        }
      };
      if (!res.data.error) checkAuthentication();
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error.response?.data.message || error.message);
        toast.error(error.response?.data.message || error.message);
      } else {
        console.log("an unknown error occured");
      }
    } finally {
      setError(null);
      setLoadingg(false);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen justify-center items-center border border-black gap-8">
      <div className="w-full flex gap-2 flex-col items-center justify-center">
        <Logo className="w-4/10 lg:w-3/12 xl:w-2/10" />
        <p className="italic text-md">Your one Stop AI friend</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-3/4 sm:w-[350px] text-center border border-border bg-gradient-to-br from-card to-sidebar rounded-2xl px-8"
      >
        <h1 className="text-zinc-900 dark:text-white text-3xl mt-10 font-medium">
          {state === "login" ? "Login" : "Register"}
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2 pb-6">
          Please {state === "login" ? "sign in" : "sign up"} to continue
        </p>

        {/* USERNAME FIELD */}
        {state !== "login" && (
          <div className="flex items-center mt-4 w-full border h-12 rounded-full overflow-hidden pl-6 gap-2">
            {/* User Icon */}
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
              <path d="M20 21a8 8 0 0 0-16 0" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              type="text"
              placeholder="Name"
              className="bg-transparent text-zinc-600 dark:text-zinc-200 placeholder-zinc-500 dark:placeholder-zinc-400 outline-none text-sm w-full h-full"
              name="name"
              value={data.name}
              onChange={onChangeHandler}
              required
            />
          </div>
        )}

        {/* EMAIL INPUT */}
        <div className="flex items-center mt-4 w-full border h-12 rounded-full overflow-hidden pl-6 gap-2">
          {/* Mail Icon */}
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
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <input
            type="email"
            placeholder="Email id"
            className="bg-transparent text-zinc-600 dark:text-zinc-200 placeholder-zinc-500 dark:placeholder-zinc-400 outline-none text-sm w-full h-full"
            name="email"
            value={data.email}
            onChange={onChangeHandler}
            required
          />
        </div>

        {/* PASSWORD INPUT */}
        <Password
          data={data}
          onChangeHandler={onChangeHandler}
          className={`flex items-center mt-4 w-full border h-12 rounded-full overflow-hidden pl-6 gap-2`}
        />
        {/* ERROR HANDLER */}
        {error && (
          <div className="mt-5 text-left text-sm italic text-destructive w-full text-nowrap">
            <span>{error}</span>
          </div>
        )}

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="mt-4 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
        >
          {state === "login" ? "Login" : "Create Account"}
        </button>

        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-3 mb-11">
          {state === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <button
            type="button"
            className="text-indigo-500 dark:text-indigo-400"
            onClick={() =>
              setState((prev) => (prev === "login" ? "register" : "login"))
            }
          >
            {state === "login" ? "Register" : "Login"}
          </button>
        </p>
      </form>
    </div>
  );
};

export default Form;
