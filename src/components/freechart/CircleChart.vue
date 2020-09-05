<script>
import {Pie} from 'vue-chartjs'
import axios from '../../js/axios';

export default {
    name: 'CircleChart',
    extends: Pie,
    props: ["datacollection1", "options1"],
    mounted(){
        this.renderChart(this.datacollection1, this.options1);
    },
    watch: {
        datacollection1(to){
            this.renderChart(this.datacollection1, this.options1);
        },
        options1(){
            this.renderChart(this.datacollection1, this.options1);
        }
    }
}
</script>