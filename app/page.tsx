'use client';

import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Placeholder for waitlist API
    setTimeout(() => {
      alert('Thanks for joining the waitlist!');
      setEmail('');
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-600 to-teal-700 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-xl">Atlas</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#product" className="text-gray-700 hover:text-gray-900">Product</a>
            <a href="#how" className="text-gray-700 hover:text-gray-900">How it Works</a>
            <a href="#privacy" className="text-gray-700 hover:text-gray-900">Privacy</a>
            <a href="#about" className="text-gray-700 hover:text-gray-900">About</a>
            <button className="bg-teal-700 text-white px-6 py-2 rounded font-medium hover:bg-teal-800">
              Join Waitlist
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Stop wondering what to do next.
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Atlas analyzes your Gmail, Google Calendar, and tasks to build a personalized daily plan so you can focus on what matters.
            </p>
            <div className="flex gap-4">
              <button onClick={(e) => {
                const el = document.querySelector('#waitlist');
                el?.scrollIntoView({ behavior: 'smooth' });
              }} className="bg-teal-700 text-white px-8 py-3 rounded font-medium hover:bg-teal-800">
                Join Waitlist
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded font-medium hover:bg-gray-50 flex items-center gap-2">
                <span>▶</span> Watch Demo
              </button>
            </div>
            <div className="flex gap-8 mt-12 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-lg">🔒</span> Read-only access
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🔔</span> Disconnect anytime
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🔐</span> Atlas never sends emails
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-8 hidden lg:block">
            <div className="bg-white rounded p-6 shadow-sm">
              <div className="text-sm font-semibold text-gray-700 mb-4">Without Atlas</div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>📧</span> Sarah Thompson
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>📧</span> Contract signed
                </div>
              </div>
              <div className="text-sm font-semibold text-gray-700 mt-6 mb-4">With Atlas</div>
              <div className="bg-teal-50 p-4 rounded">
                <p className="text-sm font-semibold text-teal-900 mb-2">Good morning, Sripad</p>
                <p className="text-sm text-teal-800">Here's your plan for today:</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-teal-700 font-semibold text-sm">02 THE PROBLEM</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4">
              You have too much.<br />No clarity on what matters.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg">
              <div className="text-2xl font-bold text-red-500 mb-4">47</div>
              <p className="text-gray-700 font-semibold">unread emails.</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="text-2xl font-bold text-red-500 mb-4">6</div>
              <p className="text-gray-700 font-semibold">meetings today.</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="text-2xl font-bold text-red-500 mb-4">18</div>
              <p className="text-gray-700 font-semibold">open tasks.</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-lg mt-8 text-center max-w-2xl mx-auto">
            <p className="text-gray-700 text-lg">
              That's the problem every productivity app ignores.
            </p>
          </div>
        </div>
      </section>

      {/* How Atlas Think Section */}
      <section className="bg-teal-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-teal-100 font-semibold text-sm">03 SEE ATLAS THINK</span>
            <h2 className="text-4xl font-bold mt-4 mb-4">
              Watch Atlas turn noise into<br />clarity in 10 seconds.
            </h2>
            <button className="text-teal-100 hover:text-white flex items-center gap-2 mx-auto">
              ▶ Play 30-second demo
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-12">
            {[
              { icon: '1️⃣', title: 'Email arrives', desc: 'From Alex Johnson\nTo Sripad' },
              { icon: '2️⃣', title: 'Atlas reads highlight', desc: 'Can you send the\nproposal by Friday?' },
              { icon: '3️⃣', title: 'Atlas reasons', desc: 'Why this matters:\n• Deadline mentioned\n• Waiting for response' },
              { icon: '4️⃣', title: 'Confidence score', desc: 'Confidence\nHigh\nIt\'s important\nto act on.' },
              { icon: '5️⃣', title: 'Added to today\'s plan', desc: '✓ Follow up with Alex\nConfidence: High' },
            ].map((step, i) => (
              <div key={i} className="bg-teal-600 rounded-lg p-6">
                <div className="text-2xl mb-3">{step.icon}</div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-teal-100 text-sm whitespace-pre-line">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Atlas Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-teal-700 font-semibold text-sm">05 WHY ATLAS WORKS</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-4">
              Not more features.<br />Better decisions.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🧠', title: 'It Explains Why', desc: 'Unlike other apps that show you everything, Atlas shows you why something matters today. See the reasoning before you act.' },
              { icon: '📊', title: 'It Gets Smarter', desc: 'When you take action, Atlas learns. When you skip something, Atlas teams. Your priorities become personalized every single day.' },
              { icon: '✅', title: 'Your Data. Your Control.', desc: 'Read-only access. You\'re in control. Never sends emails. Disconnect anytime.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built by Sripad */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-teal-700 font-semibold text-sm">06 BUILT BY SRIPAD</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
            <div className="bg-gradient-to-b from-gray-200 to-gray-300 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">👤</div>
                <p className="text-gray-600">Sripad Photo</p>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Built by Sripad.</h3>
              <div className="space-y-3 text-gray-700 mb-6">
                <p>✓ I'm a high school founder in Atlanta.</p>
                <p>✓ I was finalist in Youth For Business AI & a business program (150+ applicants).</p>
                <p>✓ I built Atlas because I couldn't find a productivity app that helped me decide what to do next. Every app I tried organized information.</p>
                <p>✓ Atlas is the product I wish existed.</p>
              </div>
              <p className="text-gray-600 italic">
                "I was spending way more time deciding what to work on than actually doing the work. I knew there had to be a better way."
              </p>
              <p className="text-gray-700 font-semibold mt-4">— Sripad</p>
            </div>
          </div>
        </div>
      </section>

      {/* Your First Plan */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-teal-700 font-semibold text-sm">04 YOUR FIRST PLAN IN 60 SECONDS</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-4 mb-12">3 steps to your first plan.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Connect your apps (30 seconds)', apps: ['Gmail', 'Google Calendar', 'Todoist'] },
              { step: '2', title: 'Atlas analyzes your commitments', highlight: 'This usually takes ~30 seconds' },
              { step: '3', title: 'Good morning, here\'s your plan', tasks: ['Follow up with Alex', 'Finish pitch deck', 'Prepare for design review'] },
            ].map((section, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-6">
                <div className="text-teal-700 font-bold text-lg mb-4">{section.step}</div>
                <h3 className="font-bold text-gray-900 mb-4">{section.title}</h3>
                {section.apps && (
                  <div className="space-y-2">
                    {section.apps.map((app, j) => (
                      <div key={j} className="flex items-center gap-2 text-gray-600">
                        <span className="text-lg">📱</span> {app} <span className="text-green-600 ml-2">Connected</span>
                      </div>
                    ))}
                  </div>
                )}
                {section.highlight && (
                  <p className="bg-blue-50 text-blue-800 p-3 rounded text-sm">{section.highlight}</p>
                )}
                {section.tasks && (
                  <div className="space-y-2">
                    {section.tasks.map((task, j) => (
                      <div key={j} className="flex items-center gap-2 text-gray-700">
                        <input type="checkbox" className="w-4 h-4" defaultChecked />
                        {task}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-teal-700 font-semibold text-sm">07 PRICING</span>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-2">Simple pricing.</h2>
            <p className="text-gray-600 text-lg">No surprises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Beta Access</h3>
              <p className="text-4xl font-bold text-teal-700 mb-6">Free</p>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li>✓ Gmail integration</li>
                <li>✓ Google Calendar integration</li>
                <li>✓ Todoist integration</li>
                <li>✓ Daily plan generation</li>
              </ul>
              <button className="w-full bg-teal-700 text-white py-3 rounded font-medium hover:bg-teal-800">
                Join Waitlist
              </button>
            </div>
            <div className="bg-white rounded-lg p-8 border border-gray-200 opacity-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Future Plans</h3>
              <p className="text-lg text-gray-600 mb-6">Pricing announced before public launch.</p>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li>✓ Advanced planning</li>
                <li>✓ Additional integrations</li>
                <li>✓ Automations</li>
                <li>✓ Premium features</li>
              </ul>
              <button className="w-full border border-gray-300 text-gray-400 py-3 rounded font-medium cursor-not-allowed">
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="waitlist" className="bg-teal-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-teal-100 font-semibold text-sm">08 JOIN THE WAITLIST</span>
          <h2 className="text-4xl font-bold mt-4 mb-4">
            Be one of the first people to use Atlas.
          </h2>
          <p className="text-teal-100 mb-8">Join the waitlist and get access before public launch.</p>
          <form onSubmit={handleWaitlist} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded bg-white text-gray-900 placeholder-gray-500"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-teal-900 hover:bg-teal-950 px-8 py-3 rounded font-medium disabled:opacity-50"
            >
              {isLoading ? 'Joining...' : 'Join Waitlist'}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-semibold mb-4">Build by Sripad.</h4>
              <p className="text-sm">Atlas is the product I wish existed.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">How it Works</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-sm text-gray-500">© 2024 Atlas. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
