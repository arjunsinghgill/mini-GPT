// ASG portfolio
// mini GPT src https routes home
// Arjun Singh Gill

const form = document.getElementById('query_text_form');

form.addEventListener( "submit", async function(evt) {
  evt.preventDefault();
  await submit_query(evt.target);
} );


const div_response = document.getElementById('response_text');


// connect to websocket server
const websocket = new WebSocket('wss://localhost:8082');

websocket.onopen = (event) => {
    console.log('Connection opened!', event);
};

websocket.onmessage = (event) => {
//  console.log('Message received:', event.data);
  insert_query_text_gpt(event.data);
};

websocket.onerror = (error) => {
    console.error('WebSocket error:', error);
};

websocket.onclose = (event) => {
    console.log('Connection closed:', event.code, event.reason);
};

function insert_query_text_gpt(text)
{
  let TMP_el = document.createElement('div');
  TMP_el.textContent = text;
  TMP_el.style.textAlign = 'left';
  TMP_el.style.width = '100%';
  TMP_el.style.marginTop = '3vh';
  TMP_el.style.marginBottom = '3vh';
  div_response.appendChild(TMP_el);
}

function insert_query_text_user(text)
{
  let TMP_el = document.createElement('div');
  TMP_el.textContent = text;
  TMP_el.style.backgroundColor = 'rgba(235,235,235,1)';
  TMP_el.style.textAlign = 'right';
  TMP_el.style.width = '100%';
  TMP_el.style.marginTop = '3vh';
  TMP_el.style.marginBottom = '3vh';
  div_response.appendChild(TMP_el);
}


async function submit_query( form_element )
{
  let form_query_text = form_element.querySelector("#query_text_input").value;
  websocket.send(form_query_text); // Send an initial message
  insert_query_text_user(form_query_text);
  form_element.querySelector("#query_text_input").value = "";
}

