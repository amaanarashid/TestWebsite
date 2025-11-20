import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function App() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState(null);

  const handleSubmit = () => {
    setSubmittedName(name);
    setName("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg"
      >
        <Card className="shadow-2xl rounded-2xl p-6 backdrop-blur-xl bg-white/20 border-white/30 text-white">
          <CardContent>
            <h1 className="text-3xl font-bold mb-6 text-center drop-shadow">Welcome</h1>

            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="p-3 rounded-xl bg-white/80 text-black focus:outline-none shadow"
              />

              <Button
                onClick={handleSubmit}
                className="rounded-xl py-3 text-lg font-semibold shadow-xl"
              >
                Submit
              </Button>

              {submittedName && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-xl mt-4 font-medium"
                >
                  Hello, {submittedName}!
                </motion.p>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
