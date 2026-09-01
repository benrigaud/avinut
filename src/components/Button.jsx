import './Button.css'

// variant: 'blue' | 'green' | 'black' | 'outline'
function Button({ variant = 'blue', className = '', children, ...props }) {
  return (
    <button className={`btn btn--${variant}${className ? ` ${className}` : ''}`} {...props}>
      {children}
    </button>
  )
}

export default Button
