import React from 'react'

const Title = ({title}:{title:string}) => {
    return (
        <h1 className='ps-4 border-s-4 border-primary text-2xl font-bold '>{title}</h1>

    )
}

export default Title