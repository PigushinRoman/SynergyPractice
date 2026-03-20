export function getViewsCorrect(numberOfViews)
{
    const lastTwoDigits = numberOfViews % 100;
    const lastDigit = numberOfViews % 10;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return `просмотров`;
    }
    if (lastDigit === 1) {
      return `просмотр`;
    }
    if (lastDigit >= 2 && lastDigit <= 4) {
      return `просмотра`;
    }
    return `просмотров`;
}