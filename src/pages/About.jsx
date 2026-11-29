import React from 'react'

function About() {
    return (
        <>
            <div className='flex flex-wrap gap-2 sm:gap-x-6 items-center justify-center'>
                <h1 className='text-4xl font-bold leading-none tracking-tight sm:text-6xl'>
                    We Love
                </h1>
                <div className="stats bg-primary shadow">
                    <div className="stat">
                        <div className="stat-title text-primary-content text-4xl font-bold tracking-widest">
                            Comfy
                        </div>
                    </div>
                </div>
            </div>
            <p className='mt-6 text-lg leading-8 max-w-2xl mx-auto'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis animi quam libero nemo minima dignissimos explicabo, debitis deserunt expedita voluptate tenetur dicta impedit voluptatum maxime voluptas rerum? Adipisci inventore nemo numquam ducimus deleniti, dolor itaque fugit, quod quaerat eius, repellendus corrupti facere modi voluptatem minima.
            </p>
        </>
    )
}

export default About