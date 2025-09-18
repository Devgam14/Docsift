// components/InputBox.jsx
import clsx from 'clsx';

const InputBox = ({ type = 'text', placeholder = '', style, className,
onChange, name,...rest }) => {
  return (
    <input
      type={type}
      style={style}
      onChange={onChange}
      name={name}
      placeholder={placeholder}
      {...rest}
      className={clsx(
        `h-[2.8rem] text-[0.9rem] p-[4px] bg-primary outline-none text-accent
        focus:placeholder-sec border-b-2 border-b-sec transition ease-in-out
        duration-500 font-mont border-t-0 border-l-0 border-r-0 focus:bg-primary`,
        className
      )}
    />
  );
};

export default InputBox;
