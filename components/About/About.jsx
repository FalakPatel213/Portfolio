import React from 'react';

function About() {
    return (
        <main className="py-10 sm:py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 md:px-12 xl:px-6 text-gray-600">
                <div className="space-y-8 md:space-y-0 md:flex md:gap-8 lg:items-center lg:gap-12">
                    <div className="w-full md:w-5/12 lg:w-5/12">
                        <a href="https://github.com/FalakPatel213"
                            target='_blank'>
                            <img
                                src="https://github.com/FalakPatel213.png"
                                alt="Falak Patel"
                                className="rounded-lg w-full max-w-md mx-auto object-cover"
                            />
                        </a>
                    </div>

                    <div className="w-full md:w-7/12 lg:w-6/12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold">
                            About Me
                        </h2>

                        <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-7 text-gray-600">
                            I'm Falak Patel, a Computer Science and Engineering undergraduate with a passion for technology, problem-solving, and continuous learning. Currently pursuing my Bachelor's degree at New LJ Institute of Engineering and Technology, I maintain a CGPA of 9.56/10.
                        </p>

                        <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
                            My interests span Software Development, Web Development, Data Analytics, and Machine Learning. I enjoy transforming ideas into practical solutions through programming, creative thinking, and modern technologies.
                        </p>

                        <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
                            With hands-on experience in Python, ReactJS, Java, JavaScript, and SQL, I have worked on projects ranging from interactive web applications to algorithmic visualizations and management systems.
                        </p>

                        <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
                            I'm always eager to explore emerging technologies, strengthen my technical expertise, and contribute to meaningful projects that create real-world impact.
                        </p>

                        <div className="flex justify-center my-6">
                            <a
                                href="/public/Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium border border-gray-900 hover:bg-white hover:text-gray-900 transition-all duration-300"
                            >
                                View Resume
                            </a>
                        </div>
                    </div>
                </div>
                <div className="p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Areas of Interest
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            {
                                title: "Data Analytics",
                                desc: "Transforming raw data into meaningful insights and visualizations."
                            },
                            {
                                title: "Machine Learning",
                                desc: "Exploring intelligent algorithms and data-driven solutions."
                            },
                            {
                                title: "Software Development",
                                desc: "Building efficient and practical software solutions."
                            },
                            {
                                title: "Web Development",
                                desc: "Creating responsive and interactive web experiences."
                            }
                        ].map((item) => (
                            <div
                                key={item.title}
                                className="block bg-white border border-gray-200 rounded-lg p-4 sm:p-5 hover:shadow-md hover:border-orange-300 transition duration-200 min-w-0"
                            >
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900 break-words min-w-0">
                                    {item.title}
                                </h3>

                                <p className="text-sm sm:text-base leading-7 text-gray-600">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Education
                    </h2>

                    <div className="bg-gray-50 border-l-4 border-gray-900 rounded-r-xl p-6 space-y-3">
                        <h3 className="text-2xl font-semibold text-gray-900">
                            Bachelor of Engineering (B.E.)
                        </h3>

                        <h4 className="text-xl text-gray-900">
                            Computer Science and Engineering
                        </h4>

                        <p className="text-gray-600">
                            New LJ Institute of Engineering and Technology
                        </p>

                        <p className="text-gray-600">
                            Gujarat Technological University (GTU)
                        </p>

                        <p className="text-gray-600">
                            Ahmedabad, Gujarat, India
                        </p>

                        <div className="border-t border-gray-200 pt-4">
                            <span className="text-2xl font-bold text-gray-900">
                                9.56/10
                            </span>

                            <span className="text-gray-600 ml-2">CGPA</span>

                            <p className="text-gray-600 text-sm sm:text-base tracking-widest uppercase">
                                Expected Graduation <b>·</b> 2027
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Certifications & Achievements
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            {
                                title: "NPTEL – Systems and Usable Security",
                                desc: "IIT Indore | Elite | 75%"
                            },
                            {
                                title: "Technical Certifications",
                                desc: "AI Tools, Data Science, Python"
                            },
                            {
                                title: "Technical Leadership",
                                desc: "Led and coordinated collaborative projects and time-bound technical challenges."
                            }
                        ].map((item) => (
                            <div
                                key={item.title}
                                className="block bg-white border border-gray-200 rounded-lg p-4 sm:p-5 hover:shadow-md hover:border-orange-300 transition duration-200 min-w-0"
                            >
                                <h3 className="text-base sm:text-lg font-semibold text-gray-900 break-words min-w-0">
                                    {item.title}
                                </h3>

                                <p className="text-sm sm:text-base leading-7 text-gray-600">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Languages
                    </h2>

                    <div className="flex flex-wrap gap-4">
                        {["English", "Hindi", "Gujarati"].map((language) => (
                            <span
                                key={language}
                                className="border border-gray-200 text-gray-600 rounded-full px-6 py-2 hover:bg-gray-900 hover:text-white transition-all duration-300"
                            >
                                {language}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default About;
