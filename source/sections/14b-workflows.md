# Workflows
> The exact steps, from what comes in to what comes out.

{{workflow}}

## The four cards
{{kinds}}

## How to read one
[D] One main row, read from left to right. It shows what happens when everything goes well.
[D] The first card is marked "Start here", so nobody has to look for the beginning.
[D] The result is a solid card. It names what the person gets, such as "Ready to pay".
[D] Side paths sit above or below the step they leave from. Each grey arrow has a short label that starts with "If".
[D] A dashed card means it ends here, or a person or another workflow takes over.
[P] If there are several ways in, put them in the first card and join them into one arrow.
[P] If a side path comes back, its arrow lands on the step where the work carries on.

## On each card
[D] A small grey caption, a bold action of two to four words, and a small tag with the tool.
[D] Start the action with a plain verb, such as "Finds the order".
[D] Show the logo beside the tool name when the tool has one.
[D] No step numbers and no long explanations.
[P] Use the caption for the time or the detail, such as "Within 1 minute".
[P] When a person decides, say so on the card.

## When steps wait for a reply
Put the day in the caption. Use one dashed bracket for something that can happen during several steps.

{{chase}}

## Done when
Every workflow ends with a short list of tests. The work is finished when all of them pass.

{{done}}

[P] Write four or five tests that anyone can run with a made-up example.
[P] Test the side paths too, not only the main row.
[P] The list has open boxes and space between the lines. No dividers.

## Size
[P] Six cards at most on the main row. A longer job becomes two workflows, and the first one ends by naming the second.
[P] One workflow on a page, with a title, a short summary, the drawing and the list.
[P] Labels never touch a card or cross an arrow.
[P] On a phone the row turns into one column, and side paths sit under their step.

## Workflow or explainer
| Show this | Use |
|---|---|
| The idea, to someone new | An [explainer drawing](#drawings) |
| The exact steps, to the people who will use it | A workflow |
| A proposal | An explainer drawing first, then the workflows |

## Use the code
Put this in the page after the [Setup](#setup) step. The styles are in `figures.css`. Add `side`, `end` or `solid` to a `step` to change the card, and `up` or `down` to place a side path. For fewer than six steps, set `--cols` on the figure.

```html Workflow
<figure class="workflow" style="--cols:3">
  <ol>
    <li>
      <div class="step solid"><span class="here">Start here</span><b>Invoice arrives</b></div>
    </li>
    <li>
      <div class="step"><small>Order and delivery</small><b>Finds the order</b><span class="tool">SharePoint</span></div>
      <div class="down">
        <p class="if">If there is no order</p>
        <div class="step side"><b>Asks the buyer</b></div>
      </div>
    </li>
    <li><div class="step solid"><b>Ready to pay</b></div></li>
  </ol>
</figure>
```
