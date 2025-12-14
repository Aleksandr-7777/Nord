/* Реализуем слайдер */
const swiper = new Swiper(".swiper", {
      pagination: {
        el: ".swiper-pagination",
      },
      autoplay: {
        delay: 2500,
        disableOnInterection: false
      }
    });

  

/* Реализуем якорь */
const anchors = document.querySelectorAll('a[href*="#"]');
for ( let anchor of anchors) {
anchor.addEventListener("click", function(event) {
event.preventDefault();
const anchor__find = anchor.getAttribute("href");
document.querySelector(anchor__find).scrollIntoView({
behavior: "smooth",
block: "start"
})
})
}

/* Реализуем переключение темы */
let changeTheme = document.querySelector(".changeThemeCheckbox");

changeTheme.onchange = function() {
  if (this.checked) {
    theme.setAttribute('href', 'CSS/dark_theme.css');
    localStorage.setItem('theme', true);
  } else {
    theme.setAttribute('href', 'CSS/style.css');
    localStorage.setItem('theme', false);
  }
}

if (localStorage.getItem('theme') == 'true') {
  theme.setAttribute("href", "CSS/dark_theme.css");
  changeTheme.checked = true;
}



/* Приведём расчёт длины гильзы в трубе */

const ButtonClick = document.querySelector("#Button");
ButtonClick.addEventListener("click", ButtonClickResult);

function ButtonClickResult () {
const radio_straight = document.querySelector("#straight");
const radio_oblique = document.querySelector("#oblique");

let pipe_diameter_str = (document.querySelector("#pipe_diameter").value).replace(',','.');
let fitting_str = (document.querySelector("#fitting").value).replace(',','.');
let pipe_diameter = Number(pipe_diameter_str);
let fitting = Number(fitting_str);
let full_length = pipe_diameter + fitting;



straightVariable = document.querySelector("#straight");
obliqueVariable = document.querySelector("#oblique");
let noTypeSleeveVariable = document.querySelector("#noTypeSleeve");

if (!straightVariable.checked && !obliqueVariable.checked) {
  
  noTypeSleeveVariable.textContent ='Укажите тип гильзы';
} 
else if (straightVariable.checked || obliqueVariable.checked) {
noTypeSleeveVariable.textContent = ""
}




//Проверяем input на наличие значений

let noVariableInputs = document.querySelectorAll(".noVariable");
noVariableInputs.forEach(noVariableInput => {
  let specifyVariable = document.createElement('span');
  specifyVariable.textContent = "Укажите значение";
  specifyVariable.setAttribute("class", "createElementNoVariable");
  let nextElement = noVariableInput.nextElementSibling;
  if (noVariableInput.value === "" && nextElement.textContent !== "Укажите значение") {
    // Если текст пустой, создаём и вставляем span
    noVariableInput.insertAdjacentElement("afterEnd", specifyVariable);
  } 
  else if (noVariableInput.value !== "" && nextElement.tagName === "SPAN") { 
    // Проверяем, есть ли следующий элемент и является ли он span
      nextElement.remove();
  } 
  });



 


if (pipe_diameter_str != '' && fitting_str !='') {

if (radio_straight.checked) {
let top_limit = full_length * 0.3;
let bottom_limit = full_length * 0.7;
let result = document.querySelector("#result");
result.innerHTML = "Подберите длину гильзы в диапазоне от " + top_limit.toFixed(1) + " мм до " + bottom_limit.toFixed(1) + " мм";
}

if (radio_oblique.checked) {
let top_limit = (full_length * 0.3)/0.707;
let bottom_limit = (full_length * 0.7)/0.707;
let result = document.querySelector("#result");
result.innerHTML = "Подберите длину гильзы в диапазоне от " + top_limit.toFixed(1) + " мм до " + bottom_limit.toFixed(1) + " мм";
}
}
}

/* Приведём расчёт потери напряжения */

const ButtonClick_voltage_drop = document.querySelector("#Button_voltage_drop");
ButtonClick_voltage_drop.addEventListener("click", ButtonClickResult_voltage_drop);
function ButtonClickResult_voltage_drop () {




//Проверяем input на наличие значений

let noVariableInputs = document.querySelectorAll(".noVariable_voltage_drop");
noVariableInputs.forEach(noVariableInput => {
  let specifyVariable = document.createElement('span');
  specifyVariable.textContent = "Укажите значение";
  specifyVariable.setAttribute("class", "createElementNoVariable");
  let nextElement = noVariableInput.nextElementSibling;
  if (noVariableInput.value === "" && nextElement.textContent !== "Укажите значение") {
    // Если текст пустой, создаём и вставляем span
    noVariableInput.insertAdjacentElement("afterEnd", specifyVariable);
  } 
  else if (noVariableInput.value !== "" && nextElement.tagName === "SPAN") { 
    // Проверяем, есть ли следующий элемент и является ли он span
      nextElement.remove();
  } 
  });







  //Проверяем input на наличие значений

const active_resistance_copper = new Array(0.0123, 0.0074, 0.00463, 0.00309, 0.00184, 0.00116, 0.00074, 0.00053, 0.00037, 0.000265, 0.000195, 0.000154, 0.000124, 0.000100, 0.000077);
const reactivity_resistance_copper = new Array(0.000115, 0.000104, 0.000095, 0.00009, 0.000073, 0.0000675, 0.0000662, 0.0000637, 0.0000625, 0.0000612, 0.0000602, 0.0000602, 0.0000596, 0.0000596, 0.0000587);

const active_resistance_aluminum = new Array(0.206, 0.0125, 0.00781, 0.00521, 0.00312, 0.00195, 0.00125, 0.000894, 0.000625, 0.000447, 0.000329, 0.000261, 0.000208, 0.000169, 0.00013);
const reactivity_resistance_aluminum = new Array(0.000115, 0.000104, 0.000095, 0.00009, 0.000073, 0.0000675, 0.0000662, 0.0000637, 0.0000625, 0.0000612, 0.0000602, 0.0000602, 0.0000596, 0.0000596, 0.0000587);

const material = document.querySelector("#material").value;
const section = $(".select_section:selected").attr("value");
const voltage = document.querySelector("#voltage_select").value;
const length_str = (document.querySelector("#input_1_length").value).replace(',','.');
const power_str = document.querySelector("#input_2_power").value.replace(',','.');
const cos_f_str = document.querySelector("#input_3_cos_f").value.replace(',','.'); 
const length = Number(length_str);
const power = Number(power_str);
const cos_f = Number(cos_f_str); 


const sin_f = Math.acos(cos_f);

if (material == "Медь") {
var active_resistance_value = active_resistance_copper[section];
var reactivity_resistance_value = reactivity_resistance_copper[section];
}


if (material == "Алюминий") {
var active_resistance_value = active_resistance_aluminum[section];
var reactivity_resistance_value = reactivity_resistance_aluminum[section];
}
  
if (voltage==380){
var current = power/(Math.sqrt(3)*voltage*cos_f);
var voltage_drop = ((Math.sqrt(3)*current*length*(active_resistance_value*cos_f + reactivity_resistance_value*sin_f))/voltage)*100;
}


if (voltage==220) {
var current = power/(voltage*cos_f);
var voltage_drop = ((2*current*length*(active_resistance_value*cos_f + reactivity_resistance_value*sin_f))/voltage)*100;
}
if (length_str !='' && power_str !='' && cos_f_str != '') {
let result_voltage_drop = document.querySelector("#result_voltage_drop");
result_voltage_drop.innerHTML = "Падение напряжения составляет: " + voltage_drop.toFixed(2) + "%";
}
}
 
/* Приведём расчёт тока короткого замыкания */

const lines_number = document.querySelectorAll('input[name="lines"]');
lines_number.forEach(radio => {
  radio.addEventListener("click", lines_number_click);
})

/* Инициализируем переменные выбранных радио кнопок */
const first_line = document.querySelector("#first_line");
const second_line = document.querySelector("#second_line");

const radio_line_one = document.querySelector("#radio_line_one");
const radio_line_two = document.querySelector("#radio_line_two");
const radio_line_three = document.querySelector("#radio_line_three");

function lines_number_click () {
  if (radio_line_one.checked)  {
    first_line.style.display = "block";
    second_line.style.display = "none";
    third_line.style.display = "none";

  }

  if (radio_line_two.checked)  {
    first_line.style.display = "block";
    second_line.style.display = "block";
    third_line.style.display = "none";
  }

   if (radio_line_three.checked)  {
    first_line.style.display = "block";
    second_line.style.display = "block";
    third_line.style.display = "block";
  }
  
}

const ButtonClick_short_circuit = document.querySelector("#Button_short_circuit");
ButtonClick_short_circuit.addEventListener("click", ButtonClickResult_short_circuit);
function ButtonClickResult_short_circuit () {


  if (input_1_length_line_one != '' && input_1_length_line_two !='' && input_1_length_line_three !='' && input_3_contact_resistance !='') {
/* Создадим массивы для дальнейшей привязки элементов к атрибутам выпадающих списков */
const winding = new Array(1.036, 0.649, 0.412, 0.259, 0.162, 0.104, 0.065, 0.043, 0.027, 0.018, 0.302, 0.187, 0.12, 0.0754, 0.047, 0.03, 0.019, 0.014, 0.009, 0.00785, 0.0056, 0.0036);
const resistance_line_copper = new Array(29.1, 17.46, 10.94, 7.28, 4.34, 2.74, 1.746, 1.25, 0.872, 0.626, 0.46, 0.362, 0.292, 0.244, 0.18);
const resistance_line_aluminum = new Array(29.5, 18.4, 12.3, 7.36, 4.6, 2.96, 2.1, 1.48, 1.054, 0.776, 0.616, 0.492, 0.4, 0.306);
/* Инициализируем переменную сопротивления обмотки трансформатора на подстанции*/
const transformer_winding_select = $(".transformer_winding_select:selected").attr("value");
const input_3_contact_resistance = Number(document.querySelector("#input_3_contact_resistance").value);
/* Инициализируем переменные первой линии*/
const material_line_one = document.querySelector("#material_line_one").value;
const input_1_length_line_one = Number(document.querySelector("#input_1_length_line_one").value)/1000;
const section_line_one = $(".select_section_line_one:selected").attr("value");
const par_line_one = $(".par_line_one:selected").val();
/* Инициализируем переменные второй линии*/
const material_line_two = document.querySelector("#material_line_two").value;
const input_1_length_line_two = Number(document.querySelector("#input_1_length_line_two").value)/1000;
const section_line_two = $(".select_section_line_two:selected").attr("value");
const par_line_two = $(".par_line_two:selected").val();
/* Инициализируем переменные третьей линии*/
const material_line_three = document.querySelector("#material_line_three").value;
const input_1_length_line_three = Number(document.querySelector("#input_1_length_line_three").value)/1000;
const section_line_three = $(".select_section_line_three:selected").attr("value");
const par_line_three = $(".par_line_three:selected").val();
/* Инициализируем переменную сопротивления обмотки трансформатора*/
const Z_transformater_winding = winding[transformer_winding_select];
/* Инициализируем переменные сопротивления петли*/
const Z_chain_copper_line_one = resistance_line_copper[section_line_one];
const Z_chain_aluminum_line_one = resistance_line_aluminum[section_line_one];
const Z_chain_copper_line_two = resistance_line_copper[section_line_two];
const Z_chain_aluminum_line_two = resistance_line_aluminum[section_line_two];
const Z_chain_copper_line_three = resistance_line_copper[section_line_three];
const Z_chain_aluminum_line_three = resistance_line_aluminum[section_line_three];




/* Реализуем выбор количества линий */
/* Расчёт с одной линией */

if (radio_line_one.checked) {

if (material_line_one == "Медь") {
  let short_circuit = 231/(Z_transformater_winding + ((Z_chain_copper_line_one*input_1_length_line_one)/par_line_one) + input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

else if (material_line_one == "Алюминий") {
  let short_circuit = 231/(Z_transformater_winding + ((Z_chain_aluminum_line_one*input_1_length_line_one)/par_line_one) + input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}
}

/* Расчёт с двумя линиями */
if (radio_line_two.checked) {

if (material_line_one == "Медь" && material_line_two == "Медь") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_copper_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_copper_line_two*input_1_length_line_two)/par_line_two)+ 
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

else if (material_line_one == "Медь" && material_line_two == "Алюминий") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_copper_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_aluminum_line_two*input_1_length_line_two)/par_line_two)+ 
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

else if (material_line_one == "Алюминий" && material_line_two == "Медь") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_aluminum_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_copper_line_two*input_1_length_line_two)/par_line_two)+ 
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

else if (material_line_one == "Алюминий" && material_line_two == "Алюминий") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_aluminum_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_aluminum_line_two*input_1_length_line_two)/par_line_two)+ 
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

}


/* Расчёт с тремя линиями */

if (radio_line_three.checked) {

if (material_line_one == "Медь" && material_line_two == "Медь" && material_line_three == "Медь") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_copper_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_copper_line_two*input_1_length_line_two)/par_line_two) + ((Z_chain_copper_line_three*input_1_length_line_three)/par_line_three) +
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

if (material_line_one == "Медь" && material_line_two == "Медь" && material_line_three == "Алюминий") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_copper_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_copper_line_two*input_1_length_line_two)/par_line_two) + ((Z_chain_aluminum_line_three*input_1_length_line_three)/par_line_three) +
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

if (material_line_one == "Медь" && material_line_two == "Алюминий" && material_line_three == "Медь") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_copper_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_aluminum_line_two*input_1_length_line_two)/par_line_two) + ((Z_chain_copper_line_three*input_1_length_line_three)/par_line_three) +
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

if (material_line_one == "Медь" && material_line_two == "Алюминий" && material_line_three == "Алюминий") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_copper_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_aluminum_line_two*input_1_length_line_two)/par_line_two) + ((Z_chain_aluminum_line_three*input_1_length_line_three)/par_line_three) +
     input_3_contact_resistance);
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";
}

if (material_line_one == "Алюминий" && material_line_two == "Алюминий" && material_line_three == "Алюминий") {
  let short_circuit = 231/(Z_transformater_winding +
     ((Z_chain_aluminum_line_one*input_1_length_line_one)/par_line_one) + ((Z_chain_aluminum_line_two*input_1_length_line_two)/par_line_two) + ((Z_chain_aluminum_line_three*input_1_length_line_three)/par_line_three) +
     input_3_contact_resistance);
console.log(short_circuit);
 
let result_short_circuit = document.querySelector("#result_short_circuit_current");
result_short_circuit.innerHTML = "Ток короткого замыкания составляет: " + short_circuit.toFixed(2) + " A";

 }
}
  }
}

/* Расчёт СОУЭ */


const Button_SOUE = document.querySelector("#Button_SOUE");
Button_SOUE.addEventListener("click", ButtonClickSOUE);
function ButtonClickSOUE () {

//Проверяем input на наличие значений

let noVariableInputs = document.querySelectorAll(".noVariable_SOUE");
noVariableInputs.forEach(noVariableInput => {
  let specifyVariable = document.createElement('span');
  specifyVariable.textContent = "Укажите значение";
  specifyVariable.setAttribute("class", "createElementNoVariable");
  let nextElement = noVariableInput.nextElementSibling;
  


  if (noVariableInput.value === "" && nextElement.textContent !== "Укажите значение") {
    // Если текст пустой, создаём и вставляем span
    noVariableInput.insertAdjacentElement("afterEnd", specifyVariable);
  } 
  else if (noVariableInput.value !== "" && nextElement.tagName === "SPAN") { 
    // Проверяем, есть ли следующий элемент и является ли он span
      nextElement.remove();
  } 
  });

let boller_sound_str = (document.querySelector("#boller_sound").value).replace(',','.');
  let SOUE_max_sound_str  = (document.querySelector("#SOUE_max_sound").value).replace(',','.');
  let boller_sound = Number(boller_sound_str);

  if (document.querySelector("#boller_sound").value !== '' && document.querySelector("#SOUE_max_sound").value !=='') {
  let radius_L = boller_sound * 2;
  let result_SOUE = document.querySelector("#result_SOUE"); 
  result_SOUE.innerHTML = "Радиус нормативного действия оповещателя составляет: " + radius_L.toFixed(2) + "м";
  
  }
}


