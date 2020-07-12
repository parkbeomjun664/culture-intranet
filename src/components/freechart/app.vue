<template>
    <div class="container">
        <!-- <div id="chart">
            <apexchart type="line" height="350" :options="chartOptions" :series="series"></apexchart>
        </div> -->
    </div>
</template>
<script src="https://cdn.jsdelivr.net/npm/apexcharts"></script><script>
import Vue from 'vue'
import ApexCharts from 'apexcharts'

  // new Vue({
  //       el: '#app',
  //       components: {
  //         apexchart: VueApexCharts,
  //       },
  //       data: {
          
  //         series: [{
  //           name: 'Website Blog',
  //           type: 'column',
  //           data: [440, 505, 414, 671, 227, 413, 201, 352, 752, 320, 257, 160]
  //         }, {
  //           name: 'Social Media',
  //           type: 'line',
  //           data: [23, 42, 35, 27, 43, 22, 17, 31, 22, 22, 12, 16]
  //         }],
  //         chartOptions: {
  //           chart: {
  //             height: 350,
  //             type: 'line',
  //           },
  //           stroke: {
  //             width: [0, 4]
  //           },
  //           title: {
  //             text: 'Traffic Sources'
  //           },
  //           dataLabels: {
  //             enabled: true,
  //             enabledOnSeries: [1]
  //           },
  //           labels: ['01 Jan 2001', '02 Jan 2001', '03 Jan 2001', '04 Jan 2001', '05 Jan 2001', '06 Jan 2001', '07 Jan 2001', '08 Jan 2001', '09 Jan 2001', '10 Jan 2001', '11 Jan 2001', '12 Jan 2001'],
  //           xaxis: {
  //             type: 'datetime'
  //           },
  //           yaxis: [{
  //             title: {
  //               text: 'Website Blog',
  //             },
            
  //           }, {
  //             opposite: true,
  //             title: {
  //               text: 'Social Media'
  //             }
  //           }]
  //         },
          
          
  //       },
        
  //     })
    
export default {
    name: "freechart",
    
}
</script>
<style lang="scss">

</style>