/**
 * @fileoverview Определение документа, состоящего только из списка задач.
 */

import { Lexer, type Token, type Tokens } from 'marked';

export type TaskListStatus = 'none' | 'incomplete' | 'complete';

function isListToken(token: Token): token is Tokens.List {
  return token.type === 'list';
}

function collectListItems(list: Tokens.List, target: Tokens.ListItem[]): void {
  for (const item of list.items) {
    target.push(item);
    for (const child of item.tokens) {
      if (isListToken(child)) {
        collectListItems(child, target);
      }
    }
  }
}

export function getTaskListStatus(body: string): TaskListStatus {
  const tokens = Lexer.lex(body);
  const meaningful = tokens.filter(token => token.type !== 'space');
  if (
    meaningful.length === 0 ||
    meaningful.some(token => token.type !== 'list')
  ) {
    return 'none';
  }

  const items: Tokens.ListItem[] = [];
  for (const token of meaningful) {
    if (isListToken(token)) {
      collectListItems(token, items);
    }
  }

  if (items.length === 0 || items.some(item => !item.task)) {
    return 'none';
  }

  return items.every(item => item.checked === true) ? 'complete' : 'incomplete';
}
