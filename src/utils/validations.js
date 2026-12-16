export const checkEmail = (email) => {
  if (!email.length) {
    return "Please Enter Email";
  } else if (!isNaN(email)) return "Invalid Email";
  else {
    if (/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) return null;
    return "Invalid Email";
  }
};

export function checkName(name) {
  if (!name) return "Please enter name.";
  return null;
}

export function checkUnits(units) {
  if (!units) return "Please select an option";
  return null;
}

export function checkLocation(location) {
  if (!location) return "Please select an option";
  return null;
}

export function checkStaffId(id) {
  if (!id) return "Please enter staff id";
  else if (id < 850 || id > 52000) return "Invalid staff id";
  return null;
}
