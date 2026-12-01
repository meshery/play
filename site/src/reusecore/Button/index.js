import React from "react";
import PropTypes from "prop-types";
import BtnStyle from "./btn.style";

const Button = ({
  className,
  children,
  url,
  external,
  icon,
  title,
  upperCase,
  as,
  onClick,
  ...props
}) => {
  const addClasses = ["appion__btn"];
  if (className) {
    addClasses.push(className);
  }

  const content = (
    <>
      {children}
      {icon ? <img src={icon} alt={title || ""} /> : <> </>}
      {title}
    </>
  );

  if (url) {
    return (
      <BtnStyle
        as="a"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={addClasses.join(" ")}
        onClick={onClick}
        {...props}
      >
        {content}
      </BtnStyle>
    );
  }

  return (
    <BtnStyle
      as={as}
      className={addClasses.join(" ")}
      onClick={onClick}
      {...props}
    >
      {content}
    </BtnStyle>
  );
};

Button.propTypes = {
  as: PropTypes.oneOf(["button", "a",]), //--
  upperCase: PropTypes.bool,
  title: PropTypes.string,
  url: PropTypes.string,
  className: PropTypes.string,
  external: PropTypes.bool,
  icon: PropTypes.string,
  onClick: PropTypes.func
};

export default Button;