import React from 'react'

const MenuCard = (props) => {
  return (
    <>
    <div className="menu-card">
          <img src={props.image}   alt="Pizza"
          />

          <div className="menu-content">
            <h3>{props.name}</h3>
            <p>{props.desc}</p>
            <span className="price">{props.price}</span>
          </div>
        </div>
    </>
  )
}

export default MenuCard