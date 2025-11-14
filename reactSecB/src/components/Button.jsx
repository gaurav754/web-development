

const Button = ({ondisplay,children}) => {
  return (
    <div>
        <button onClick={ondisplay}>{children}</button>
    </div>
  )
}

export default Button