export default function Input(props){
    return(
        <div className="form-elements">
            <input 
            type={props.type} 
            name ={props.name} 
            id={props.element_id} 
            placeholder={props.placeholder}
            size={70}
            value={props.value}
            onChange={props.onChange}/>
        </div>
    )
}