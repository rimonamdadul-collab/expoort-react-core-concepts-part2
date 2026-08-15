export default function Friend({Friend}){
    console.log(Friend)
    const {name,email}=Friend
    return (
    <div>
        <h4>name:{name}</h4>
        <p>email:{email}</p>
    </div>
)
}