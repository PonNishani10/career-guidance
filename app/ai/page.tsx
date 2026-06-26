"use client";

import { useState } from "react";

export default function AIPage() {
    const [result, setResult] = useState("");

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold">
                AI Career Advisor
            </h1>

            <button
                onClick={() =>
                    setResult("Engineering may suit you.")
                }
                className="bg-blue-600 text-white px-4 py-2 mt-4"
            >
                Get Suggestion
            </button>

            <p className="mt-4">{result}</p>
        </div>
    );
}