import './Button.css'

// variant: 'blue' | 'green' | 'black' | 'outline'
function Button({ variant = 'blue', children, ...props }) {
  return (
    <button className={`btn btn--${variant}`} {...props}>
      {children}
    </button>
  )
}

export default Button
