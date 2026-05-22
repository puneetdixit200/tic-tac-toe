const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const createGame = () => {
  const createBox = () => ({
    innerText: "",
    disabled: false,
    listeners: {},
    addEventListener(event, callback) {
      this.listeners[event] = callback;
    },
  });

  const boxes = Array.from({ length: 9 }, createBox);
  const msg = { innerText: "" };
  const msgContainer = {
    classList: {
      classes: new Set(["hide"]),
      add(name) {
        this.classes.add(name);
      },
      remove(name) {
        this.classes.delete(name);
      },
      contains(name) {
        return this.classes.has(name);
      },
    },
  };

  const document = {
    querySelectorAll(selector) {
      assert.equal(selector, ".box");
      return boxes;
    },
    querySelector(selector) {
      if (selector === "#reset-btn" || selector === "#new-btn") {
        return { addEventListener() {} };
      }
      if (selector === ".msg-container") {
        return msgContainer;
      }
      if (selector === "#msg") {
        return msg;
      }
      throw new Error(`unexpected selector ${selector}`);
    },
  };

  const appSource = fs.readFileSync("app.js", "utf8");
  vm.runInNewContext(appSource, { document });

  return { boxes, msg, msgContainer };
};

const playMoves = (boxes, moves) => {
  for (const index of moves) {
    boxes[index].listeners.click();
  }
};

{
  const { boxes, msg, msgContainer } = createGame();
  playMoves(boxes, [2, 0, 4, 1, 3, 5, 7, 8, 6]);

  assert.equal(msg.innerText, "Congratulations, O Wins!");
  assert.equal(msgContainer.classList.contains("hide"), false);
}

{
  const { boxes, msg, msgContainer } = createGame();
  playMoves(boxes, [0, 1, 2, 4, 3, 5, 7, 6, 8]);

  assert.equal(msg.innerText, "It's a Draw! Play again?");
  assert.equal(msgContainer.classList.contains("hide"), false);
}
