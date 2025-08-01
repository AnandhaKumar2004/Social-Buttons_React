const Button = props => {
  const {className, name} = props
  return <button className={className}>{name}</button>
}

const element = (
  <div>
    <h1 className='header'>Social Buttons</h1>
    <div className='btn-container'>
      <Button className='like' name='Like' />
      <Button className='comment' name='Comment' />
      <Button className='save' name='Save' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
