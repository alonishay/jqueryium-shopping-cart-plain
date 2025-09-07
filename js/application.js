let updateItemTotal = function (el) {
    let itemPrice = parseFloat($(el).find(".price span").text());
    let itemQTY = parseFloat($(el).find(".quantity input").val());
    let totalPrice = itemPrice * itemQTY;

    if(isNaN(itemQTY)) {
        itemQTY = 0; $(el).find(".quantity input").val("0");
         $(el).find(".total span").text("0");
         return;
    }   

    $(el).find(".total span").text(totalPrice.toFixed(2));
}

let updateTotal = function () {
    let itemTotals = [];
    let totalPriceElement = $("#totalPrice");
    $("tbody tr:not(:last-child)").each(function (el) {
        itemTotals.push(parseFloat($(this).find(".total span").text()));
    })

    totalPriceElement.children("span").text(itemTotals.reduce(function (acc, x) {
        return acc + x;
    }).toFixed(2))

}

$(document).ready(function() {

    let timeout;
    
    $(document).on("input", "tr", function(event) {
        let context = this;
        clearTimeout(timeout);
        timeout = setTimeout(function () {
            updateItemTotal(context);
            updateTotal();
        }, 300)
        
    })

    $(document).on("click", "button.remove", function(event) {
        $(this).closest("tr").remove()
        updateTotal();
    })

    $("#addItem").on("submit", function(event) {
        event.preventDefault();
        let name = $(this).find("[name=item]").val();
        let price = parseFloat($(this).find("[name=price]").val());
        let quantity = $(this).find("[name=addQuantity]").val();
        let total = price * quantity;

        if(name !== '' && !isNaN(price) && quantity !== '') {
            $('<tr> <td class="name">' + name + '</td> <td class="price">$<span>' + price.toFixed(2) + '</span></td><td class="quantity">QTY <input type="number" name="quantity" value="'+ quantity + '" step="any" min="0"/></td><td class="total">$<span>' + total.toFixed(2) + '</span></td><td><button class="btn remove btn-danger btn-sm remove">REMOVE</button></td></tr>').insertBefore("tbody tr:last")

        $(this).find("[name=item]").val('');
        $(this).find("[name=price]").val('');
        $(this).find("[name=addQuantity]").val('');

        updateTotal();
        }

    })
})