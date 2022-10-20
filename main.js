var toString = $('.name').html()
var OGarray = toString.split('');
var genNum
var counter = 0
var cutOffAt = 2
var obfuscated = 1

function getRandom(len) {
  return new Array(len + 1).join('2');

}

function Gen() {
  var length = toString.length;
  genNum = getRandom(length);
  $('.letters').html(genNum);
}

function parser(NUarray) {
  $.each(NUarray, function(index, value) {
    if (value == 0) {
      NUarray[index] = OGarray[index]
    } else if (value == OGarray[index]) {
      NUarray[index] = OGarray[index]
    } else if (isNaN(value)) {
      NUarray[index] = OGarray[index]
    } else {
      change = Math.round(Math.random() * 5);
      NUarray[index] = change
    }
  });
  if (NUarray.toString() == OGarray.toString()) {
    obfuscated = 0
    window.clearInterval(interval)
  }
  if (counter == 50) {
    obfuscated = 0
    window.clearInterval(interval)
    NUarray = OGarray

  }
  counter += 1
  return NUarray.join("")

}

function Genletters(stringToChange) {
  var string = stringToChange.toString().split('')
  return genNum = parser(string)
}

function runThis() {
  Genletters(genNum)
  $('.name').html(genNum)
}
Gen();
var interval = setInterval(function() {
  runThis();
}, 60);