import "./index.scss"
import { useState } from "react"

const projectData = [
    {id: '1', project: 'robotics', content: ''}
];
export default function Work(scrollY) {

    return (
        <main>
            <section>
                <div className="heroPage">
                    <h1 className='title'>
                        View my projects
                    </h1>
                    <p>
                        I like to make things because I like creating.
                    </p>
                </div>
                
            </section>
            <div className="project-container">
                <div className="project-1">
                    
                </div>
                <div className="project-2">

                </div>
                <div className="project-3">

                </div>
                
            </div>
        </main>
    )
}

