//  Start Right Navbar

const getsitesettings = document.getElementById("sitesettings");

    getsitesettings.addEventListener('click',function(){
        document.body.classList.toggle('show-nav');
    });
//  End Right Navbar


// Start Navbar

        // start top navbar
        function dropbtn(e){
            // console.log(e.target);
            // console.log(e.target.parentElement.nextElementSibling);
            e.target.parentElement.nextElementSibling.classList.toggle("show");

        }
        // End top navbar

//end Navbar

$(document).ready(function(){
    // Start Navbar
        // start left sidebar
            $(".sidebarlinks").click(function(){
                $(".sidebarlinks").removeClass("currents");
                $(this).addClass("currents");
            });
        // end left sidebar
    // end Navbar
});

// Start Gauge Area

// End Gauge Area


// <!-- Start Expenses Area -->
const ctx = document.getElementById('myChart');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [12, 19, 3],
        borderWidth: 1
      }]
    },
    options: {
    }
  });

// <!-- end Expenses Area -->

// Start guage
var gaugeurs = new JustGage({
    id: "gaugeusers",
    value: 50,
    min: 0,
    max: 100,
    decimals: 2,
    gaugeWidthScale: 0.6
});

var gaugecus = new JustGage({
    id: "gaugecoustomer",
    value: 50,
    min: 0,
    max: 100,
    decimals: 2,
    gaugeWidthScale: 0.6
});

var gaugeemps = new JustGage({
    id: "gaugeemployes",
    value: 50,
    min: 0,
    max: 100,
    decimals: 2,
    gaugeWidthScale: 0.6
});

var gaugeinvs = new JustGage({
    id: "gaugeinvester",
    value: 50,
    min: 0,
    max: 100,
    decimals: 2,
    gaugeWidthScale: 0.6
});

// update the value randomly
setInterval(() => {
    gaugeurs.refresh(Math.random() * 100);
    gaugecus.refresh(Math.random() * 100);
    gaugeemps.refresh(Math.random() * 100);
    gaugeinvs.refresh(Math.random() * 100);
}, 5000)

// end guage

// Start Earning Area
 google.charts.load('current', {'packages':['corechart']});
      google.charts.setOnLoadCallback(drawChart);

      function drawChart() {
        var data = google.visualization.arrayToDataTable([
          ['Year', 'Sales', 'Expenses'],
          ['2021',  1000,      400],
          ['2022',  1170,      460],
          ['2023',  660,       1120],
          ['2024',  1030,      540],
          ['2025',  4000,      354]
        ]);

        var options = {
          title: 'Sale Performance',
          curveType: 'function',
          legend: { position: 'bottom' }
        };

        var chart = new google.visualization.LineChart(document.getElementById('curve_chart'));

        chart.draw(data, options);
      }
// End Earning Area


// Start fotter
const getyear = document.getElementById('getyear');
const getfullyear = new Date().getFullYear();
getyear.textContent = getfullyear;


// End fotter
