const monthNames = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];
const dayNames = [ 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday' ];

function setCookie(cname, cvalue) {
  const timeElapsed  = Date().now;
  const d = new Date(timeElapsed);
  d.setTime(d.getDate() + 365);
  const expires = "expires="+ d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}
  
function getCookie(cname) {
  const name = cname + "=";
  const decodedCookie = decodeURIComponent(document.cookie);
  const ca = decodedCookie.split(';');
  for(let i = 0; i <ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function isString(s) {
  return Object.prototype.toString.call(s) === "[object String]"
}

function pad(i) {
  if (i < 10) {
    i = "0" + i;
  }
  return i;
}

function removeZuluTime(d)
{
  if (d) {
    d = d.replace('Z', '');
  }

  return d;
}

function formatDate(d) {
  if (d) {
    if (isString(d)) {
      d = new Date();
    }

    return pad(d.getFullYear()) + '-' + pad(d.getMonth()) + '-' + pad(d.getDate());
  } else {
    return '-';
  }
}

function displayDate(d) {
  if (d) {
    if (isString(d)) {
      d = new Date();
    }

    return pad(d.getDate()) + ' / ' + pad(d.getMonth()+1) + ' / ' + pad(d.getFullYear());
  } else {
    return '-';
  }
}

function getDbFormat(d)
{
  if (!d) {
    var d = new Date();
  }

  return pad(d.getFullYear()) + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate());
}

function getDate() {
  var d = new Date();
  return formatDate(d);
}

function formatTime(d) {
  if (d) {
    if (isString(d)) {
      d = new Date(removeZuluTime(d));
    }
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  } else {
    return '-';
  }
}

function getTime(d) {
  if (d) {
    if (isString(d)) {
      d = new Date(removeZuluTime(d));
    } else {
      d = new Date(d);
    }
  } else {
    d = new Date();
  }

  return formatTime(d);
}

function formatAMPM(dateStr) {
  const timeSplit = dateStr.split(':');
  let hours = parseInt(timeSplit[0]);
  let minutes = parseInt(timeSplit[1]);
  let ampm = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0'+minutes : minutes;
  const strTime = hours + ':' + minutes + ' ' + ampm;
  return strTime;
}

function calculateMinutes(d1, d2) {
  const start = new Date(d1);
  const finish = new Date(d2);

  const diffInMilliseconds = Math.abs(start - finish);
  const minutes = Math.floor(diffInMilliseconds / 1000 / 60);

  return minutes;
}

function calculateHours(minutes) {
    if (minutes == 0) {
      return 0;
    } else {
      const precision2 = Math.pow(10, 1);
      return Math.round((minutes / 60) * precision2) / precision2;
    }
}

function selectIndexByValue(select, value) {
  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].value == value) {
      select.selectedIndex = i;
    }
  }
}

function sendPost(url, data, callback) {
  const xhttp = new XMLHttpRequest();
  xhttp.open("POST", url, true);
  xhttp.setRequestHeader("Content-type", "application/json");
  xhttp.send(data);

  xhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
      callback(this.response);
    }
  };
}

function replaceAll(str,find,replaceWith) {
  while(str.indexOf(find) >= 0) {
    str = str.replace(find, replaceWith);
  }
  return str;
}