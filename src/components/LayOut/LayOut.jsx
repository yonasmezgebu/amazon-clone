import React from 'react'
import Header from '../header/Header'
import AllFooter from '../Footer/AllFooter'

function LayOut({children}) {
  return (
    <div>
        <Header />
{children}
<AllFooter/>
    </div>
  )
}

export default LayOut