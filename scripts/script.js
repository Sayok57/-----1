document.addEventListener('DOMContentLoaded', function(){
    const btn = document.getElementById('btn');
    const out = document.getElementById('out');
    let isChanged = false;
    const img = document.createElement('searchImg');
    btn.addEventListener("click", search)
    function search(){
        if(!isChanged){
            out.textContent = "|";
        }
        else{
            out.innerHTML = '<img src = "assets/images/search-normal.svg">'+"Search"
        }
        isChanged = !isChanged;
        console.log("Btn clicked");
    }
    const offerElements = [
    document.getElementById('offerOne'),
    document.getElementById('offerTwo'),
    document.getElementById('offerThree')];
    let activeOffer = null;
    offerElements.forEach((element, index) =>{
        element.addEventListener('click', ()=>{
            if(index == 1){
                document.getElementById("offerCardsContainer").innerHTML = ` 
                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (3).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (1).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852.png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (2).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>
                `
            }
            if(index == 2){
                document.getElementById("offerCardsContainer").innerHTML = ` 
                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (1).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (2).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852.png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (3).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>
                `
            }
            if(index == 0){
                document.getElementById("offerCardsContainer").innerHTML = ` 
                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852.png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (1).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (2).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>

                <div class="offerCard">
                    <div class="offerCardImage">
                        <img src = "assets/images/Rectangle 29852 (3).png">
                    </div>
                    <div class="offerCardInfo">
                        <h3>President Apart</h3>
                        <p> <img src = "assets/images/location.svg"> Mokondo Street No.198</p>
                        <h4>$20 <p>/night</p></h4>
                    </div>
                    <div class="hr2"></div>
                    <div class="offerCardView"><p>View Detail</p></div>
                </div>
                `
            }
            if(activeOffer == element){
                resetElement(element);
                activeOffer = null;
            }
            else{
                if (activeOffer){
                    resetElement(activeOffer);
                }
            }
            activateElement(element);
            activeOffer = element;
        })
    })
    function activateElement(element){
        element.style.background = '#499BFC !important';
        element.style.color = "white !important";
        element.classList.add("offerActive");
        element.classList.add("offerAnim");
    }
    function resetElement(element){
        element.style.background = "#111315";
        element.style.color = "gray !important";
        element.classList.remove("offerAnim");
        element.classList.remove("offerActive");
    }
    let currentText = '';
    const display = document.getElementById('displayText');
    const inputArea = document.getElementById('keyboardInput');
    inputArea.addEventListener('click', function(){
        this.focus();
    })
    inputArea.addEventListener('keydown', function(e){
        e.preventDefault();
        if (e.key === 'Backspace') {
            currentText = currentText.slice(0, -1);
        } else if (e.key === 'Enter') {
            currentText += '\n';
        } else if (e.key === 'Space') {
            currentText += ' ';
        } else if (e.key.length === 1) { // Обычные символы
            currentText += e.key;
        }
        display.textContent=currentText;
        inputArea.innerHTML = currentText.replace(/\n/g, '<br>');
    })
})