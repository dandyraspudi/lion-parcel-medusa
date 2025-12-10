import "reflect-metadata";
import "./mocks/controllers/index";
import "./mocks/matchMedia";
import "./mocks/components";
import "./mocks/general";
import "./mocks/libraries";

// handle replaceAll is not a function
if (typeof String.prototype.replaceAll === "undefined") {
  String.prototype.replaceAll = function(match, replace) {
    return this.replace(new RegExp(match, "g"), () => `${replace}`);
  };
}

jest.setTimeout(60000);
