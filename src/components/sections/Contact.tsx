export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-indigo-600 mb-6">Get In Touch</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Let's discuss how we can collaborate on your next AI-powered project
          </p>
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <a
                href="mailto:hello@ai-generalist.com"
                className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7 7 7-7M5 3v6l3-3h6l-3 3v6l3-3h6l-3-3v-6M5 12v6h14v-6M5 21v-6h14v6M5 15h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6z" />
                </svg>
                hello@ai-generalist.com
              </a>
            </div>
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://linkedin.com/in/ai-generalist"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.396 5.146A11.955 11.955 0 0112 2.944a11.955 11.955 0 017.174 6.456A13.937 13.937 0 0024 6.864a13.937 13.937 0 00-7.173-2.075A11.955 11.955 0 0112 2.021a11.955 11.955 0 01-7.174 6.456A13.937 13.937 0 003.606 6.864a11.955 11.955 0 01-2.023.06A13.96 13.96 0 01.692 6.843C1.637 7.517.5 8.368 1.04 9.353a11.956 11.956 0 015.924 2.353m15.398-2.353A11.946 11.946 0 0112 5.945a11.946 11.946 0 01-7.175 2.072M4.2 4.2h1.6M13.5 7.5l3 3L15 12m0 0l3 3v5m-3-3H9m12 0v5m-3-3h.01M9 12H5m12 0a3 3 0 01-3 3H5a3 3 0 01-3-3v-2a3 3 0 013-3h6a3 3 0 013 3z" />
                </svg>
                linkedin.com/in/ai-generalist
              </a>
            </div>
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://twitter.com/ai-generalist"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197 2.098a1 1 0 00.118 1.613l1.368 8.995a1 1 0 00.99 1.06h3.688l-1.317 7.738a1 1 0 00.53 1.98h5.117a1 1 0 00.526-1.98l1.293-7.566h3.705a1 1 0 00.904-1.338l-3.258-6.17a1 1 0 00-.617-.53l-2.628 1.935l1.988-10.035ZM6.837 5.138l-2.628.957a1 1 0 00-.361 1.08l1.988 10.035a1 1 0 00.868.43l3.197-2.098a1 1 0 01.535.108l3.197 2.114a1 1 0 01.1.76l1.293 7.566a1 1 0 00.706.25l2.628-.956a1 1 0 01-.361-1.08l-3.258-6.17a1 1 0 01-.617-.53l-1.988 1.007L6.837 5.138Z" />
                </svg>
                @ai-generalist
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};