import SpkTooltips from "@/shared/@spk-reusable-components/general-reusable/reusable-uielements/spk-tooltips"
import { data$, getState } from "@/shared/layouts-components/services/switcherServices"
import { Fragment, useEffect, useState } from "react"
import { Link } from "react-router-dom"

const MenuLoop = ({ sideBarMenu, level, handleToMenu, HoverToggleInnerMenuFn }: any) => {
  const handleClick = (event: any) => {
    event.preventDefault() // Prevents the default anchor behavior navigation;
  }

  let [variable, setVariable] = useState(getState())
  useEffect(() => {
    const subscription = data$.subscribe(e => {
      // No need to manually update component state, the UI will re-render automatically
      setVariable(e)
    })

    return () => subscription.unsubscribe() // Clean up the subscription
  }, [])

  const local_varaiable = variable
  return (
    <Fragment>
      <Link
        to="#!"
        className={`side-menu__item ${sideBarMenu?.selected ? "active" : ""}`}
        onClick={event => {
          event.preventDefault()
          handleToMenu(event, sideBarMenu, undefined, level > 1)
        }}
        onMouseEnter={event => HoverToggleInnerMenuFn(event, sideBarMenu)}
      >
        <i className="ri-arrow-right-s-line side-menu__angle"></i>
        <span className={`${local_varaiable?.dataVerticalStyle == "doublemenu" ? "" : "d-none"}`}>
          <SpkTooltips placement="auto" title={sideBarMenu.title}>
            <div>{sideBarMenu.icon}</div>
          </SpkTooltips>
        </span>
        {local_varaiable?.dataVerticalStyle != "doublemenu" ? sideBarMenu.icon : ""}
        <span className={`${level == 1 ? "side-menu__label" : ""}`}>
          {" "}
          {sideBarMenu.title} {sideBarMenu.badgetxt ? <span className={sideBarMenu.class}> {sideBarMenu.badgetxt} </span> : ""}
        </span>
      </Link>

      <ul
        className={`slide-menu child${level}  
      ${sideBarMenu.active && level == 1 && local_varaiable?.dataVerticalStyle === "doublemenu" ? "double-menu-active" : ""} 
      ${sideBarMenu?.dirchange ? "force-left" : ""} `}
        style={sideBarMenu?.active ? { display: "block" } : { display: "none" }}
      >
        {level <= 1 ? (
          <li className="slide side-menu__label1">
            <Link to="#!">{sideBarMenu.title} </Link>
          </li>
        ) : (
          ""
        )}
        {sideBarMenu?.children.map((firstlevel: any, index: any) => (
          <li
            className={`${firstlevel?.menutitle ? "slide__category" : ""} ${firstlevel?.type == "empty" ? "slide" : ""} ${firstlevel?.type == "link" ? "slide" : ""} ${firstlevel?.type == "sub" ? "slide has-sub" : ""} ${firstlevel.active ? "open" : ""} ${firstlevel.selected ? "active" : ""}`}
            key={index}
          >
            {firstlevel?.type === "link" ? (
              <Link to={firstlevel.path} className={`side-menu__item ${firstlevel?.selected ? "active" : ""}`}>
                {firstlevel.icon}
                <span className="">
                  {" "}
                  {firstlevel.title} {firstlevel.badgetxt ? <span className={firstlevel.class}> {firstlevel.badgetxt}</span> : ""}
                </span>
              </Link>
            ) : (
              ""
            )}
            {firstlevel?.type === "empty" ? (
              <Link to="#!" className={`side-menu__item`} onClick={handleClick}>
                {firstlevel.icon}
                {firstlevel.title}
              </Link>
            ) : (
              ""
            )}
            {firstlevel?.type === "sub" ? (
              <MenuLoop sideBarMenu={firstlevel} handleToMenu={handleToMenu} level={level + 1} HoverToggleInnerMenuFn={HoverToggleInnerMenuFn} />
            ) : (
              ""
            )}
          </li>
        ))}
      </ul>
    </Fragment>
  )
}

export default MenuLoop
