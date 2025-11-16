import React from "react";

export default function Welcome() {
    return (
        <>
            <div
                className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center relative"
                style={{
                    backgroundImage: "url('/images/1.png')",
                }}
            >
                {/* Top right buttons */}
                <div className="absolute top-6 right-8 flex space-x-3">
                    <a
                        href="/login"
                        className="border border-black text-black px-5 py-2 rounded-md text-sm font-semibold transition"
                        style={{ backgroundColor: "transparent" }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor =
                                "rgba(243,244,246,0.6)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                        }}
                    >
                        LOG IN
                    </a>

                    <a
                        href="/register"
                        className="bg-[#563d28] text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-[#3d1c00ff] transition"
                    >
                        SIGN UP
                    </a>
                </div>

                {/* Center content */}
                <div className="text-center mt-10">
                    <img
                        style={{ marginTop: "-3rem" }}
                        src="/images/2.png"
                        alt="88 Chocolates & More Logo"
                        className="mx-auto w-90 mb-6"
                    />

                    <p
                        className="text-center text-2xl font-extrabold text-[#3d1c00ff] tracking-wide leading-snug px-4"
                        style={{
                            WebkitTextStroke: ".5px white",
                            WebkitTextFillColor: "#3d1c00ff",
                            textShadow: "1px 2px rgba(0,0,0,0.5)",
                        }}
                    >
                        "Bringing you quality chocolates at an <br />
                        affordable price, always near your place."
                    </p>
                </div>
            </div>
        </>
    );
}
