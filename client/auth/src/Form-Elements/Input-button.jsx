export default function Input_button (props){
    return(
        <div className="btn-submit">
        <input type="submit" value="SUBMIT" onClick={props.onClick}/>
        </div>
    )
   
}