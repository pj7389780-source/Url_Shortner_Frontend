import { useEffect, useState } from "react";
import "./App.css";
import { axiosInstance } from "../config/axiosInstance.jsx";

function App() {
  const [urls, setUrls] = useState([]);
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const fetchData = async () => {
    const response = await axiosInstance.get("/api/url");
    setUrls(response.data.data.urls);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const inputValue = (e) => {
    setInput(e.target.value);
  };

  const createURl = async (e) => {
    e.preventDefault()
    const res = await axiosInstance.post("http://localhost:5173/api/url", {
      url: `${input}`,
    });
    fetchData();
  };
  const deleteURl = async(id)=>{
    await axiosInstance.delete(`api/url/${id}`)
    fetchData()
  }
  const copyURL = async (shortCode) => {
    const shortURL = `http://localhost:3000/${shortCode}`;
    await navigator.clipboard.writeText(shortURL);
    setCopied(true);
    setTimeout(()=>{
      setCopied(false)
    },3000)
  };

  return (
    <div className="min-h-screen bg-[#f2eee5] px-4 py-12 text-[#373329]">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#a58b61]"></span>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#95866e]">
              The little link library
            </p>
          </div>

          <h1 className="font-serif text-5xl tracking-tight text-[#39352d]">
            Shortened Links<span className="text-[#a58b61]">.</span>
          </h1>

          <p className="mt-3 text-sm tracking-wide text-[#918777]">
            A quieter way to manage your links.
          </p>
        </header>

        {/* URL Input Section */}
        <section className="mb-12 rounded-xl border border-[#ded5c6] bg-[#faf8f2] p-6 shadow-[0_4px_20px_rgba(75,60,40,0.04)] sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="font-serif text-2xl text-[#494235]">
                Create a short link
              </p>
              <p className="mt-1 text-xs text-[#a09685]">
                Paste your long URL below
              </p>
            </div>

            <span className="hidden font-serif text-3xl italic text-[#e3dacb] sm:block">
              01
            </span>
          </div>

          <form onSubmit={createURl} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="url"
              required
              placeholder="https://your-long-url.com"
              onChange={inputValue}
              className="min-w-0 flex-1 rounded-lg border border-[#e2d9ca] bg-[#f5f1e9] px-5 py-4 text-sm text-[#494235] outline-none transition-all placeholder:text-[#b0a797] focus:border-[#a58b61] focus:bg-white"
            />

            <button
              type="submit"
              className="rounded-lg bg-[#66543b] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#faf8f2] transition-all hover:bg-[#493a28] active:scale-[0.98]"
            >
              Shorten URL →
            </button>
          </form>

          <div className="mt-4 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a58b61]"></span>
            <p className="text-[10px] tracking-wide text-[#a09685]">
              Your links, neatly organized in one place.
            </p>
          </div>
        </section>

        {/* URL Collection */}
        <section className="overflow-hidden rounded-xl border border-[#ded6c8] bg-[#faf8f3] shadow-sm">
          {/* Collection Header */}
          <div className="flex items-center justify-between border-b border-[#ded6c8] px-6 py-6 sm:px-8">
            <div>
              <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-[#a09685]">
                Your saved collection
              </p>

              <h2 className="font-serif text-2xl text-[#494235]">
                Link Archive
              </h2>

              <p className="mt-1 text-xs text-[#958b7c]">
                {urls.length} saved links
              </p>
            </div>

            <span className="border border-[#e3dacb] px-3 py-2 text-[10px] uppercase tracking-widest text-[#958b7c]">
              Archive / 001
            </span>
          </div>

          {/* Table Headings */}
          <div className="hidden grid-cols-[140px_minmax(0,1fr)_90px_130px] gap-5 border-b border-[#e8e1d6] bg-[#f5f1e9] px-8 py-4 text-[10px] uppercase tracking-[0.18em] text-[#958b7c] md:grid">
            <span>Short code</span>
            <span>Original URL</span>
            <span>Clicks</span>
            <span className="text-right">Actions</span>
          </div>

          {/* URL Items */}
          <div className="divide-y divide-[#e8e1d6]">
            {urls.map((url) => (
              <div
                key={url.id}
                className="grid grid-cols-1 gap-5 px-6 py-6 transition-colors hover:bg-[#f6f2ea] md:grid-cols-[140px_minmax(0,1fr)_90px_130px] md:items-center md:gap-5 md:px-8"
              >
                {/* Short Code */}
                <div className="min-w-0">
                  <p className="mb-2 text-[10px] uppercase tracking-widest text-[#a09685] md:hidden">
                    Short code
                  </p>
                  <a
                    href={`http://localhost:3000/${url.shortCode}`}
                    target="_blank"
                    className="inline-block rounded-md border border-[#e7ddcd] bg-[#f3eee4] px-3 py-2 font-mono text-sm font-semibold tracking-wider text-[#725c3e] transition-colors hover:border-[#b49b74] hover:bg-[#ebe2d3]"
                  >
                    {url.shortCode}
                  </a>
                </div>
                {/* Original URL */}
                <div className="min-w-0">
                  <p className="mb-2 text-[10px] uppercase tracking-widest text-[#a09685] md:hidden">
                    Original URL
                  </p>

                  <p
                    className="truncate text-sm text-[#777064]"
                    title={url.originalUrl}
                  >
                    {url.originalUrl}
                  </p>
                </div>

                {/* Clicks */}
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-widest text-[#a09685] md:hidden">
                    Clicks
                  </p>

                  <p className="font-serif text-lg text-[#554e43]">
                    {url.clicks}
                    <span className="ml-2 font-sans text-[10px] text-[#a09685]">
                      visits
                    </span>
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-5 md:justify-end">
                  <button
                    onClick={() => copyURL(url.shortCode)}
                    className="text-[10px] cursor-pointer font-semibold tracking-[0.16em] text-[#806b49] transition-colors hover:text-[#3e3322]"
                  >
                    {copied ? "COPIED" : "COPY"}
                  </button>

                  <span className="h-4 w-px bg-[#e3dacb]"></span>

                  <button
                    onClick={() => deleteURl(url._id)}
                    className="text-[10px] font-semibold cursor-pointer tracking-[0.16em] text-[#a16d60] transition-colors hover:text-red-800"
                  >
                    DELETE
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-[#ded6c8] bg-[#f5f1e9] px-6 py-5 sm:px-8">
            <p className="text-[10px] tracking-wide text-[#a09685]">
              End of collection
            </p>

            <p className="font-serif text-sm italic text-[#a09685]">
              Keep it simple.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 flex flex-col items-center gap-3">
          <span className="h-px w-12 bg-[#d4c6ae]"></span>
          <p className="font-serif text-sm italic text-[#a09685]">
            Simple links. Less clutter.
          </p>
          <p className="text-[9px] uppercase tracking-[0.25em] text-[#b2a897]">
            Link Library © 2026
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
