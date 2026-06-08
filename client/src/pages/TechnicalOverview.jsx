function TechnicalOverview() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 px-6 py-12">

      <div className="max-w-5xl mx-auto space-y-8">

        {/* Title */}
        <h1 className="text-4xl font-bold text-white text-center">
          Technical Overview — Huffman Compression Platform
        </h1>

        {/* Project Summary */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            Project Summary
          </h2>

          <p>
            This project is a full-stack file compression platform that allows
            users to securely upload files, compress or decompress them using
            the Huffman Coding algorithm implemented in C++, and store the
            processed files in cloud storage.
          </p>

          <ul className="list-disc ml-6 mt-4 space-y-1 text-gray-300">
            <li>Secure user authentication</li>
            <li>File upload and processing</li>
            <li>Lossless compression and decompression</li>
            <li>Cloud storage integration</li>
            <li>Persistent file history</li>
            <li>Storage analytics</li>
          </ul>
        </section>

        {/* C++ Engine */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            C++ Compression Engine (Huffman Coding)
          </h2>

          <p>
            A native C++ implementation of Huffman Coding provides fast,
            lossless compression by assigning variable-length codes based on
            byte frequency.
          </p>

          <h3 className="text-lg font-semibold mt-4 text-white">
            How Huffman Coding Works
          </h3>

          <ol className="list-decimal ml-6 mt-2 space-y-1 text-gray-300">
            <li>Frequency analysis of bytes</li>
            <li>Min-heap construction</li>
            <li>Binary tree generation</li>
            <li>Variable-length code assignment</li>
            <li>Encoding of original data</li>
            <li>Exact reconstruction during decoding</li>
          </ol>
        </section>

        {/* Backend */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            Backend Architecture (Node.js + Express)
          </h2>

          <p>
            The backend handles authentication, uploads, execution of the
            compression engine, cloud storage, and database logging.
          </p>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mt-4 text-center font-mono text-green-400">
            User Upload → Express → C++ Engine → S3 → MongoDB
          </div>

          <ul className="list-disc ml-6 mt-4 space-y-1 text-gray-300">
            <li>Cookie-based JWT authentication</li>
            <li>Multer for uploads</li>
            <li>Child process execution</li>
            <li>MongoDB logging</li>
            <li>REST APIs</li>
          </ul>
        </section>

        {/* Cloud */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            Cloud Storage (AWS S3)
          </h2>

          <ul className="list-disc ml-6 space-y-1 text-gray-300">
            <li>Highly durable storage</li>
            <li>Independent of server lifecycle</li>
            <li>Supports large files</li>
            <li>Organized per user</li>
          </ul>
        </section>

        {/* Frontend */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            Frontend Architecture (React)
          </h2>

          <ul className="list-disc ml-6 space-y-1 text-gray-300">
            <li>React Router navigation</li>
            <li>Axios API communication</li>
            <li>HTTP-only cookie auth</li>
            <li>Dashboard with history</li>
            <li>Upload tools</li>
          </ul>
        </section>

        {/* Data Flow */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            End-to-End Data Flow
          </h2>

          <ol className="list-decimal ml-6 space-y-1 text-gray-300">
            <li>User uploads file</li>
            <li>Backend authenticates</li>
            <li>Temporary storage</li>
            <li>C++ processing</li>
            <li>Upload to S3</li>
            <li>Metadata saved</li>
            <li>Download link returned</li>
          </ol>
        </section>

        {/* Tech Stack */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-4">
            Technology Stack
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-gray-300">

            <div>
              <h3 className="font-semibold text-white mb-2">Frontend</h3>
              <ul className="list-disc ml-6">
                <li>React</li>
                <li>React Router</li>
                <li>Axios</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">Backend</h3>
              <ul className="list-disc ml-6">
                <li>Node.js</li>
                <li>Express</li>
                <li>MongoDB</li>
                <li>Multer</li>
                <li>JWT</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">Systems</h3>
              <ul className="list-disc ml-6">
                <li>C++ Huffman Engine</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">Cloud</h3>
              <ul className="list-disc ml-6">
                <li>AWS EC2</li>
                <li>AWS S3</li>
              </ul>
            </div>

          </div>
        </section>

        {/* Challenges */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            Challenges & Solutions
          </h2>

          <ul className="list-disc ml-6 space-y-1 text-gray-300">
            <li>Integrating native C++ with Node.js</li>
            <li>Safe binary handling</li>
            <li>Efficient temp file management</li>
            <li>Scalable cloud storage</li>
            <li>Secure uploads</li>
          </ul>
        </section>

        {/* Future */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            Future Enhancements
          </h2>

          <ul className="list-disc ml-6 space-y-1 text-gray-300">
            <li>WebAssembly client-side compression</li>
            <li>Batch processing</li>
            <li>Presigned secure downloads</li>
            <li>Real-time progress</li>
            <li>File sharing controls</li>
          </ul>
        </section>

      </div>
    </div>
  );
}

export default TechnicalOverview;