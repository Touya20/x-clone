import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#242d35] max-[599px]:block max-[599px]:bg-black">
      <div className="relative h-[540px] w-[600px] rounded-2xl bg-black max-[599px]:flex max-[599px]:min-h-screen max-[599px]:w-full max-[599px]:flex-col max-[599px]:rounded-none">
        <div className="relative flex items-center justify-center px-4 pt-4 max-[599px]:justify-between max-[599px]:px-3">
          <button className="absolute left-5 top-4 rounded-full p-2 text-white transition hover:bg-zinc-800 max-[599px]:static max-[599px]:p-1.5 max-[599px]:hover:bg-transparent">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          <Image
            src="/images/logo.png"
            alt="X Logo"
            width={46}
            height={46}
            className="-mt-2 max-[599px]:hidden"
          />

          <div className="hidden items-center gap-3 max-[599px]:flex">
            <button className="text-sm font-semibold text-white">
              Log in
            </button>
            <button className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black">
              Sign up
            </button>
          </div>
        </div>

        <div className="mt-8 flex h-[400px] flex-col items-center overflow-y-scroll px-8 scrollbar-hide max-[599px]:mt-0 max-[599px]:h-auto max-[599px]:flex-1 max-[599px]:overflow-visible max-[599px]:px-7 max-[599px]:pt-14">
          <div className="w-full max-w-[300px] max-[599px]:max-w-none">
            <h1 className="mb-8 text-4xl font-bold text-white max-[599px]:mb-7 max-[599px]:text-[2.2rem] max-[599px]:leading-tight">
              Sign in to X
            </h1>

            <button className="flex w-full items-center justify-center gap-3 rounded-full bg-white py-3 transition hover:bg-gray-200">
              <Image
                src="/images/google.png"
                alt="Google"
                width={20}
                height={20}
              />
              <span className="text-sm font-medium text-black">
                Sign in with Google
              </span>
            </button>

            <button className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-white py-3 transition hover:bg-gray-200">
              <Image
                src="/images/ios.png"
                alt="Apple"
                width={20}
                height={20}
              />
              <span className="text-sm font-medium text-black">
                Sign in with Apple
              </span>
            </button>

            <div className="my-5 flex items-center gap-3">
              <div className="h-[1px] flex-1 bg-gray-700"></div>
              <span className="text-white text-sm">or</span>
              <div className="h-[1px] flex-1 bg-gray-700"></div>
            </div>

            <div className="relative">
              <input
                id="identifier"
                type="text"
                placeholder=" "
                className="peer w-full rounded-md border border-gray-700 bg-black px-4 pb-2 pt-6 text-white focus:border-[#1d9bf0] focus:outline-none"
              />
              <label
                htmlFor="identifier"
                className="pointer-events-none absolute left-4 top-1 text-sm text-gray-500 transition peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#1d9bf0]"
              >
                Phone, email, or username
              </label>
            </div>

            <button className="mt-5 w-full rounded-full bg-white py-3 font-bold text-black transition hover:bg-gray-200">
              Next
            </button>

            <button className="mt-4 w-full rounded-full border border-gray-700 py-3 font-bold text-white transition hover:bg-zinc-900 max-[599px]:border-gray-600">
              Forgot password?
            </button>

            <p className="mt-8 text-sm text-gray-500 max-[599px]:mt-10 max-[599px]:text-left">
              Don't have an account?{" "}
              <Link href="#" className="text-blue-500 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        <div className="hidden border-t border-white/10 px-3 py-3 max-[599px]:mt-auto max-[599px]:grid max-[599px]:grid-cols-2 max-[599px]:gap-3">
          <button className="w-full rounded-full border border-[#536471] py-2.5 text-sm font-semibold text-[#1d9bf0]">
            Log in
          </button>
          <button className="w-full rounded-full bg-[#1d9bf0] py-2.5 text-sm font-semibold text-white">
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
}
