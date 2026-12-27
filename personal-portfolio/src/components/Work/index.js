import "./index.scss"
import { useState } from "react"

function Projects(id, name, title) {

}

const projectData = [
    {id: '1', project: 'robotics', title: ''}
];
export default function Work() {

    return (
        <main className='work-root'>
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

