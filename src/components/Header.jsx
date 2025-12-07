export default Header;

function Header(){
    return(
        <div className="header-con">
            <div className="logo">
                <img src="logo512.png" width="50" height="50" alt="React-logo" />
                <p>React</p> 
                </div>
                <ul className="pages-link">
                    <li><a href="#">Learn</a></li>
                    <li><a href="#">Reference</a></li>
                    <li><a href="#">Community</a></li>
                    <li><a href="#">Blog</a></li>
                </ul>
            
        </div>
    );
}